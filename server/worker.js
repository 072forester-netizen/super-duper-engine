/* 華語遊戲 · máy chủ xếp hạng + đồng bộ cho web trò chơi /choi (Cloudflare Worker + D1). v5.11.0
   Không tài khoản, không email: mỗi người chơi có MÃ KHÔI PHỤC 10 ký tự (gửi trong header Authorization: Bearer <mã>).
   Máy chủ chỉ lưu bản băm của mã, biệt danh, điểm và tiến trình trò chơi.

   API (JSON):
     POST /api/hello {name}        → {code, name}        tạo người chơi mới (giới hạn 20 lần/giờ mỗi địa chỉ mạng)
     GET  /api/me                  → {name}              kiểm tra mã (khôi phục trên máy khác)
     POST /api/name {name}         → {name}              đổi biệt danh
     POST /api/run                 → {run}               xin vé trước mỗi ván; máy chủ ghi giờ bắt đầu
     POST /api/score {run, game, key, score} → {ok, best}  điểm chỉ được nhận nếu hợp lý với thời gian từ vé tới lúc gửi
     GET  /api/top?game=&key=&period=week|all → {top:[{name,score,me}], mine:{rank,score}|null}
     GET  /api/overall?period=week|all → {top:[{name,pts,boards,me}], mine:{rank,pts,boards}|null}   xếp hạng tổng thể
     POST /api/duel {game, opts}   → {code, seed}        solo: tạo trận
     GET  /api/duel/MÃ             → trận (điểm đối thủ chỉ hiện sau khi mình nộp)
     POST /api/duel/MÃ/join        → nhận trận;  POST /api/duel/MÃ/score {run, score} → nộp điểm
     GET  /api/duels               → {list, rec:{win,lose,draw}}  trận của tôi
     GET  /api/elo                 → {top:[{name,r,w,l,d,me}], mine}   bảng điểm solo (Elo)
     GET  /api/sync                → {data, t}           tiến trình đã lưu
     PUT  /api/sync {data}         → {t}

   Biến môi trường: ALLOW_ORIGIN = các nguồn được gọi, cách nhau dấu phẩy (mặc định trang GitHub Pages của web).
   Ràng buộc D1: DB. */

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // bỏ I, O, 0, 1 cho dễ đọc
const WEEK = (t) => Math.floor((t + 8 * 3600e3 - 4 * 864e5) / (7 * 864e5)); // tuần bắt đầu 0 giờ thứ Hai giờ Đài Loan

/* Trò được xếp hạng: khóa hợp lệ, điểm thấp hơn là tốt hơn (low), và giới hạn hợp lý theo thời gian ván.
   max(score, sec): điểm cao nhất có thể đạt sau sec giây chơi (rộng tay, chỉ để chặn điểm vô lý). */
const LV7 = '[1-7]', AB = '(A1|A2|B1|B2|C1|C2|C2\\+|all)';
const GAMES = {
  tones:   { key: new RegExp('^' + LV7 + '$'), max: (sec) => 200 + sec * 60 },               // 1 từ ≤ 160 điểm, rơi ≥ 2 giây
  order:   { key: new RegExp('^' + AB + '$'), max: (sec) => 1 + sec / 4 },                   // số câu đúng, mỗi câu ≥ 4 giây
  pairs:   { key: /^(hz|nv|vi|py)[1-7]$/, low: true, min: 8000 },                             // thời gian (ms), ≥ 8 giây và ≤ thời gian ván; vi, py là luật cũ (trước /choi 2.39.0)
  listen:  { key: new RegExp('^' + LV7 + '$'), max: (sec) => 25 + sec * 13 },                // mỗi câu ≤ 25 điểm, ≥ 2 giây
  parts:   { key: /^(build|fam|sound)$/, max: (sec) => 1 + sec / 2 },                        // số chữ đúng
  measure: { key: /^[1-7]$/, max: (sec) => 100 + sec * 25 },                                  // mỗi từ ≤ 40 điểm
  fill:    { key: new RegExp('^' + AB + '$'), max: (sec) => 20 + sec * 11 },                 // mỗi câu ≤ 20 điểm
  chain:   { key: new RegExp('^' + LV7 + '$'), max: (sec) => 2 + sec },                      // số từ nối được
  nums:    { key: /^(price|time|date|phone|order|item|serial|model|plate|mix)[1-4]$/, max: (sec) => 25 + sec * 13 },
  opp:     { key: /^(t|g|mix)[1-7]$/, max: (sec) => 25 + sec * 13 },
  talk:    { key: new RegExp('^' + AB + '$'), max: (sec) => 20 + sec * 10 },                // Giao tiếp: mỗi lượt ≤ 20 điểm, ≥ 2 giây
  conv:    { key: /^all$/, max: (sec) => Math.min(700, 190 + sec * 6) },                    // Nghe hội thoại: điểm nghe TOCFL ước tính 190–700, ít nhất 8 câu
  mix:     { key: /(?!)/, max: () => 0 }   // solo Hỗn hợp: không có bảng riêng; điểm trận = số vòng thắng
};
/* Solo Hỗn hợp: danh sách trò của các vòng sinh từ hạt giống của phòng. games.js có hàm y hệt (mixList), hai bên phải khớp. */
const MIX_POOL = ['opp', 'listen', 'fill', 'nums', 'order', 'parts', 'tones', 'measure', 'chain']; // không có Lật cặp: Hỗn hợp tắt nghĩa tiếng Việt và pinyin
function mixList(seed, n) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const x = MIX_POOL.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x.slice(0, n);
}
// hệ số cấp cho điểm tổng: A1 ×1 … C2+ ×2,2 (khóa kết thúc bằng số cấp 1–7); Xếp câu/Điền/Giao tiếp theo tên cấp A1…C2+ (cùng hệ số); còn lại (Trộn, Ghép bộ thủ) ×1,3
const WEIGHT = `CASE WHEN key = 'A1' THEN 1.0 WHEN key = 'A2' THEN 1.2 WHEN key = 'B1' THEN 1.4 WHEN key = 'B2' THEN 1.6
  WHEN key = 'C1' THEN 1.8 WHEN key = 'C2' THEN 2.0 WHEN key = 'C2+' THEN 2.2
  WHEN key GLOB '*[1-7]' THEN 1.0 + 0.2 * (CAST(substr(key, -1) AS INTEGER) - 1) ELSE 1.3 END`;
const BAD = ['địt', 'đụ', 'lồn', 'cặc', 'buồi', 'đéo', 'fuck', 'shit', 'bitch', 'cunt', 'nigg', '幹你', '操你', '屄', '雞巴', 'admin', 'claude'];

const json = (o, status, cors) => new Response(JSON.stringify(o), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors) });
const err = (msg, status, cors) => json({ error: msg }, status || 400, cors);
async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function randCode(n) {
  const r = crypto.getRandomValues(new Uint8Array(n));
  return [...r].map((x) => ALPHA[x % 32]).join('');
}
function cleanName(s) {
  const n = String(s || '').normalize('NFC').replace(/[\u0000-\u001f\u007f<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
  if ([...n].length < 2) return null;
  const low = n.toLowerCase().replace(/\s/g, '');
  if (BAD.some((w) => low.includes(w))) return null;
  if (/@|https?:|www\.|\d{7,}/i.test(n)) return null; // không email, đường link, số điện thoại
  return n;
}

export default {
  async fetch(req, env) {
    const allow = (env.ALLOW_ORIGIN || 'https://072forester-netizen.github.io').split(',').map((s) => s.trim());
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allow.includes(origin) ? origin : allow[0],
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (origin && !allow.includes(origin)) return err('Nguồn không được phép', 403, cors);
    try {
      return await route(req, env, cors);
    } catch (e) {
      return err('Máy chủ lỗi', 500, cors);
    }
  }
};

async function route(req, env, cors) {
  const url = new URL(req.url), path = url.pathname, now = Date.now(), DB = env.DB;
  const body = async () => { try { return await req.json(); } catch (e) { return {}; } };
  const auth = async () => {
    const code = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 10) return null;
    return DB.prepare('SELECT id, name, last_run, last_score FROM players WHERE code_hash = ?').bind(await sha(code)).first();
  };

  if (path === '/api/hello' && req.method === 'POST') {
    const ip = await sha('ip:' + (req.headers.get('CF-Connecting-IP') || '?'));
    const hour = Math.floor(now / 3600e3), k = ip + ':' + hour;
    const h = await DB.prepare('SELECT n FROM hits WHERE k = ?').bind(k).first();
    if (h && h.n >= 20) return err('Tạo quá nhiều người chơi, thử lại sau một giờ', 429, cors);
    await DB.prepare('INSERT INTO hits (k, n, t) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = n + 1').bind(k, now).run();
    if (Math.random() < 0.05) await DB.prepare('DELETE FROM hits WHERE t < ?').bind(now - 2 * 3600e3).run();
    const b = await body();
    const name = cleanName(b.name) || 'Người chơi ' + (10 + Math.floor(Math.random() * 90));
    const code = randCode(10);
    await DB.prepare('INSERT INTO players (code_hash, name, created) VALUES (?, ?, ?)').bind(await sha(code), name, now).run();
    return json({ code, name }, 200, cors);
  }

  if (path === '/api/top' && req.method === 'GET') {
    const game = url.searchParams.get('game'), key = url.searchParams.get('key') || '', G = GAMES[game];
    if (!G || !G.key.test(key)) return err('Trò hoặc mục không có', 400, cors);
    const period = url.searchParams.get('period') === 'all' ? 'all' : String(WEEK(now));
    const ord = G.low ? 'ASC' : 'DESC';
    const me = await auth();
    const rows = (await DB.prepare(`SELECT b.player, p.name, b.score FROM best b JOIN players p ON p.id = b.player
      WHERE b.game = ? AND b.key = ? AND b.period = ? ORDER BY b.score ${ord}, b.t ASC LIMIT 50`).bind(game, key, period).all()).results || [];
    let mine = null;
    if (me) {
      const r = await DB.prepare('SELECT score, t FROM best WHERE player = ? AND game = ? AND key = ? AND period = ?').bind(me.id, game, key, period).first();
      if (r) {
        const c = await DB.prepare(`SELECT COUNT(*) AS n FROM best WHERE game = ? AND key = ? AND period = ? AND (score ${G.low ? '<' : '>'} ? OR (score = ? AND t < ?))`)
          .bind(game, key, period, r.score, r.score, r.t).first();
        mine = { rank: c.n + 1, score: r.score };
      }
    }
    return json({ top: rows.map((r) => ({ name: r.name, score: r.score, me: !!me && r.player === me.id })), mine }, 200, cors);
  }

  if (path === '/api/overall' && req.method === 'GET') {
    // Xếp hạng tổng thể (v5.10.0): mỗi bảng (trò + mục), người đầu bảng 1000 điểm, người khác theo tỉ lệ với người đầu
    // (Lật cặp: thời gian người đầu / thời gian của bạn), nhân hệ số cấp; cộng mọi bảng = điểm xếp hạng.
    // Lật cặp đổi luật ở /choi 2.39.0: bảng cũ (vi, py) và bảng mới (nv, hz) cùng cấp chỉ lấy cái cao hơn, để không ai mất điểm và không ai được tính hai lần.
    const period = url.searchParams.get('period') === 'all' ? 'all' : String(WEEK(now));
    const me = await auth();
    const sql = `WITH p AS (
        SELECT player, (CASE WHEN game <> 'pairs' THEN game || key WHEN key GLOB 'vi*' THEN 'pairsnv' || substr(key, 3) WHEN key GLOB 'py*' THEN 'pairshz' || substr(key, 3) ELSE game || key END) AS slot, (CASE WHEN game = 'pairs' THEN 1000.0 * MIN(score) OVER w / score ELSE 1000.0 * score / MAX(score) OVER w END) * (${WEIGHT}) AS pts
        FROM best WHERE period = ? WINDOW w AS (PARTITION BY game, key)),
      q AS (SELECT player, MAX(pts) AS pts FROM p GROUP BY player, slot),
      t AS (SELECT player, CAST(ROUND(SUM(pts)) AS INTEGER) AS pts, COUNT(*) AS boards FROM q GROUP BY player)`;
    const rows = (await DB.prepare(sql + ` SELECT t.player, p2.name, t.pts, t.boards FROM t JOIN players p2 ON p2.id = t.player ORDER BY t.pts DESC, t.player ASC LIMIT 50`).bind(period).all()).results || [];
    let mine = null;
    if (me) {
      const r = await DB.prepare(sql + ` SELECT pts, boards, (SELECT COUNT(*) FROM t AS o WHERE o.pts > t.pts OR (o.pts = t.pts AND o.player < t.player)) + 1 AS rank FROM t WHERE player = ?`).bind(period, me.id).first();
      if (r) mine = { rank: r.rank, pts: r.pts, boards: r.boards };
    }
    return json({ top: rows.map((r) => ({ name: r.name, pts: r.pts, boards: r.boards, me: !!me && r.player === me.id })), mine }, 200, cors);
  }

  const me = await auth();
  if (!me) return err('Mã khôi phục không đúng', 401, cors);

  // Đổi tên: mỗi người 1 lần / 30 ngày (người dùng 2026-12-21). Lần đổi đầu tiên được ngay.
  const RENAME_GAP = 30 * 864e5;
  const nextRename = async () => { const r = await DB.prepare('SELECT t FROM renames WHERE player = ?').bind(me.id).first(); return r ? r.t + RENAME_GAP : 0; };
  if (path === '/api/me' && req.method === 'GET') { const nx = await nextRename(); return json({ name: me.name, nextRename: nx > now ? nx : 0 }, 200, cors); }

  if (path === '/api/name' && req.method === 'POST') {
    const name = cleanName((await body()).name);
    if (!name) return err('Tên cần 2–16 ký tự, không chứa từ xấu, email hay số điện thoại', 400, cors);
    if (name === me.name) return json({ name, nextRename: 0 }, 200, cors);
    const nx = await nextRename();
    if (nx > now) return json({ error: 'Mỗi tháng chỉ được đổi tên 1 lần', nextRename: nx }, 429, cors);
    await DB.batch([DB.prepare('UPDATE players SET name = ? WHERE id = ?').bind(name, me.id),
      DB.prepare('INSERT INTO renames (player, t) VALUES (?, ?) ON CONFLICT(player) DO UPDATE SET t = ?').bind(me.id, now, now)]);
    return json({ name, nextRename: now + RENAME_GAP }, 200, cors);
  }

  if (path === '/api/run' && req.method === 'POST') {
    if (now - me.last_run < 1000) return err('Chậm lại một chút', 429, cors);
    const id = randCode(16);
    await DB.batch([
      DB.prepare('INSERT INTO runs (id, player, t0) VALUES (?, ?, ?)').bind(id, me.id, now),
      DB.prepare('UPDATE players SET last_run = ? WHERE id = ?').bind(now, me.id)
    ]);
    if (Math.random() < 0.02) await DB.prepare('DELETE FROM runs WHERE t0 < ?').bind(now - 864e5).run();
    return json({ run: id }, 200, cors);
  }

  // kiểm vé ván + điểm hợp lý (dùng chung cho xếp hạng và solo). Trả chuỗi lỗi hoặc null.
  async function checkRun(game, score, runId, allowZero) {
    const G = GAMES[game];
    if (!G || !Number.isInteger(score) || score < (allowZero ? 0 : 1) || score > 1e7) return 'Điểm không hợp lệ';
    if (allowZero && score === 0) return null; // bỏ cuộc / 0 điểm trong trận đấu: không cần vé, không lợi gì để gian lận
    if (now - me.last_score < 3000) return 'Gửi điểm quá nhanh';
    const run = await DB.prepare('SELECT t0 FROM runs WHERE id = ? AND player = ?').bind(String(runId || ''), me.id).first();
    if (!run) return 'Vé ván chơi không có hoặc đã dùng';
    await DB.prepare('DELETE FROM runs WHERE id = ?').bind(String(runId)).run(); // vé chỉ dùng một lần
    const ms = now - run.t0, sec = ms / 1000;
    if (ms > 3 * 3600e3) return 'Ván quá lâu';
    const ok = G.low ? (score === 0 || (score >= G.min && score <= ms + 2000)) : score <= G.max(sec);
    return ok ? null : 'Điểm không hợp lý với thời gian chơi';
  }

  if (path === '/api/score' && req.method === 'POST') {
    const b = await body(), G = GAMES[b.game], key = String(b.key || ''), score = Number(b.score);
    if (!G || !G.key.test(key)) return err('Điểm không hợp lệ', 400, cors);
    const bad = await checkRun(b.game, score, b.run, false);
    if (bad) return err(bad, 400, cors);
    const up = (period) => DB.prepare(`INSERT INTO best (player, game, key, period, score, t) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(player, game, key, period) DO UPDATE SET score = excluded.score, t = excluded.t
      WHERE excluded.score ${G.low ? '<' : '>'} best.score`).bind(me.id, b.game, key, period, score, now);
    await DB.batch([up('all'), up(String(WEEK(now))), DB.prepare('UPDATE players SET last_score = ? WHERE id = ?').bind(now, me.id)]);
    return json({ ok: true }, 200, cors);
  }

  /* ---------- Solo 1 đấu 1 bằng mã (v5.11.0) ----------
     Người A tạo trận (trò + tùy chọn), máy chủ cấp mã 6 ký tự và hạt giống bộ câu; A chơi, nộp điểm.
     Người B mở mã trong 24 giờ, nhận trận, chơi đúng bộ câu đó, nộp điểm. B chỉ thấy điểm A sau khi B nộp.
     Lật cặp: điểm là thời gian, ít hơn thắng; 0 = không xong ván (thua). */
  const duelView = (d, R) => {
    const role = d.a === me.id ? 'a' : d.b === me.id ? 'b' : null, G = GAMES[d.game];
    const opts0 = JSON.parse(d.opts || '{}'), nR = d.game === 'mix' ? (+opts0.rounds || 3) : 0;
    const playedA = nR ? !!R && R.a.length === nR : d.sa != null, playedB = nR ? !!R && R.b.length === nR : d.sb != null;
    const expired = now - d.t > 864e5, done = d.sa != null && d.sb != null;
    const showA = role === 'a' || d.sb != null || expired, showB = d.sb != null;
    let winner = null;
    if (done && d.ff) winner = d.ff === 'a' ? 'b' : 'a'; // đầu hàng = thua, bất kể điểm
    else if (done) {
      const sa = G.low && d.sa === 0 ? Infinity : d.sa, sb = G.low && d.sb === 0 ? Infinity : d.sb;
      winner = sa === sb ? 'draw' : (G.low ? sa < sb : sa > sb) ? 'a' : 'b';
    }
    return { code: d.code, game: d.game, opts: JSON.parse(d.opts || '{}'), seed: d.seed, role, expired: expired && !done, done, winner,
      a: { name: d.an, score: showA ? d.sa : null, played: playedA }, b: d.b ? { name: d.bn, score: showB ? d.sb : null, played: playedB } : null,
      mix: nR ? { list: mixList(d.seed, nR), a: R ? R.a : [], b: R ? R.b : [] } : null,
      left: Math.max(0, d.t + 864e5 - now), now, ff: d.ff || null, elo: d.rated ? { a: d.da, b: d.db } : null,
      live: { ra: !!d.ra, rb: !!d.rb, start: d.start || null, a: { ok: d.oka || 0, n: d.na || 0 }, b: { ok: d.okb || 0, n: d.nb || 0 } } };
  };
  const roundsOf = async (d) => {
    if (d.game !== 'mix') return null;
    const rs = (await DB.prepare('SELECT side, i, score FROM duel_rounds WHERE code = ? ORDER BY i').bind(d.code).all()).results || [];
    return { a: rs.filter((r) => r.side === 'a').map((r) => r.score), b: rs.filter((r) => r.side === 'b').map((r) => r.score) };
  };
  const view = async (code) => { const d = await duelGet(code); return duelView(d, await roundsOf(d)); };
  const duelGet = (code) => DB.prepare(`SELECT d.*, pa.name AS an, pb.name AS bn, f.side AS ff FROM duels d JOIN players pa ON pa.id = d.a LEFT JOIN players pb ON pb.id = d.b
    LEFT JOIN duel_ff f ON f.code = d.code WHERE d.code = ?`).bind(code).first();
  const dm = /^\/api\/duel\/([A-Z0-9]{6})(\/(join|score|ready|p))?$/.exec(path);

  if (path === '/api/duel' && req.method === 'POST') {
    const b = await body();
    if (!GAMES[b.game]) return err('Trò này chưa có solo', 400, cors);
    if (b.game === 'mix' && ![3, 5].includes(+((b.opts || {}).rounds))) return err('Số vòng phải là 3 hoặc 5', 400, cors);
    const opts = JSON.stringify(b.opts && typeof b.opts === 'object' ? b.opts : {});
    if (opts.length > 600) return err('Tùy chọn quá dài', 400, cors);
    const n = await DB.prepare('SELECT COUNT(*) AS n FROM duels WHERE a = ? AND t > ?').bind(me.id, now - 3600e3).first();
    if (n.n >= 30) return err('Tạo quá nhiều trận, thử lại sau', 429, cors);
    const code = randCode(6), seed = crypto.getRandomValues(new Uint32Array(1))[0];
    await DB.prepare('INSERT INTO duels (code, game, opts, seed, a, t) VALUES (?, ?, ?, ?, ?, ?)').bind(code, b.game, opts, seed, me.id, now).run();
    if (Math.random() < 0.02) await DB.prepare('DELETE FROM duels WHERE t < ?').bind(now - 30 * 864e5).run();
    return json({ code, seed }, 200, cors);
  }
  if (dm && !dm[2] && req.method === 'GET') {
    const d = await duelGet(dm[1]);
    if (!d) return err('Không có trận này', 404, cors);
    return json(duelView(d, await roundsOf(d)), 200, cors);
  }
  if (dm && dm[3] === 'join' && req.method === 'POST') {
    const d = await duelGet(dm[1]);
    if (!d) return err('Không có trận này', 404, cors);
    if (d.a === me.id) return err('Đây là trận bạn tạo, hãy gửi mã cho bạn bè', 400, cors);
    if (d.b && d.b !== me.id) return err('Trận này đã có người nhận', 409, cors);
    if (now - d.t > 864e5) return err('Trận đã hết hạn 24 giờ', 410, cors);
    if (!d.b) await DB.prepare('UPDATE duels SET b = ? WHERE code = ? AND b IS NULL').bind(me.id, d.code).run();
    return json(await view(d.code), 200, cors);
  }
  if (dm && dm[3] === 'score' && req.method === 'POST') {
    const d = await duelGet(dm[1]), b = await body(), score = Number(b.score);
    if (!d) return err('Không có trận này', 404, cors);
    const col = d.a === me.id ? 'sa' : d.b === me.id ? 'sb' : null;
    if (!col) return err('Bạn không ở trong trận này', 403, cors);
    if (b.forfeit) await DB.prepare('INSERT OR IGNORE INTO duel_ff (code, side) VALUES (?, ?)').bind(d.code, col === 'sa' ? 'a' : 'b').run();
    if (d.game === 'mix') {
      const n = +JSON.parse(d.opts).rounds || 3, list = mixList(d.seed, n), side = col === 'sa' ? 'a' : 'b', i = Number(b.round);
      if (!Number.isInteger(i) || i < 0 || i >= n) return err('Vòng không hợp lệ', 400, cors);
      if (now - d.t > 864e5 + 3 * 3600e3) return err('Trận đã hết hạn', 410, cors);
      const R0 = await roundsOf(d);
      if (R0[side].length !== i) return err('Vòng này đã nộp hoặc chưa tới', 409, cors);
      const bad = await checkRun(list[i], score, b.run, true);
      if (bad) return err(bad, 400, cors);
      await DB.batch([DB.prepare('INSERT INTO duel_rounds (code, side, i, score) VALUES (?, ?, ?, ?)').bind(d.code, side, i, score), DB.prepare('UPDATE players SET last_score = ? WHERE id = ?').bind(now, me.id)]);
      const R = await roundsOf(d);
      if (R.a.length === n && R.b.length === n && d.sa == null) { // cả hai xong mọi vòng: đếm vòng thắng
        let wa = 0, wb = 0;
        list.forEach((g, k) => { const lo = GAMES[g].low, x = lo && !R.a[k] ? Infinity : R.a[k], y = lo && !R.b[k] ? Infinity : R.b[k]; if (x !== y) { if (lo ? x < y : x > y) wa++; else wb++; } });
        await DB.prepare('UPDATE duels SET sa = ?, sb = ? WHERE code = ? AND sa IS NULL').bind(wa, wb, d.code).run();
        const d2 = await duelGet(d.code); if (!d2.rated) await rate(d2);
      }
      return json(await view(d.code), 200, cors);
    }
    if (d[col] != null) return err('Bạn đã nộp điểm trận này', 409, cors);
    if (col === 'sb' && now - d.t > 864e5 + 3 * 3600e3) return err('Trận đã hết hạn', 410, cors);
    const bad = await checkRun(d.game, score, b.run, true);
    if (bad) return err(bad, 400, cors);
    await DB.batch([DB.prepare(`UPDATE duels SET ${col} = ? WHERE code = ?`).bind(score, d.code), DB.prepare('UPDATE players SET last_score = ? WHERE id = ?').bind(now, me.id)]);
    const d2 = await duelGet(d.code);
    if (d2.sa != null && d2.sb != null && !d2.rated) await rate(d2);
    return json(await view(d.code), 200, cors);
  }
  /* đấu trực tiếp: cả hai bấm Sẵn sàng → máy chủ đặt giờ bắt đầu chung (4 giây sau); lúc chơi mỗi bên gửi tiến độ, nhận tiến độ đối thủ */
  if (dm && dm[3] === 'ready' && req.method === 'POST') {
    const d = await duelGet(dm[1]);
    if (!d) return err('Không có trận này', 404, cors);
    const col = d.a === me.id ? 'ra' : d.b === me.id ? 'rb' : null;
    if (!col) return err('Bạn không ở trong phòng này', 403, cors);
    await DB.prepare(`UPDATE duels SET ${col} = 1 WHERE code = ?`).bind(d.code).run();
    await DB.prepare('UPDATE duels SET start = ? WHERE code = ? AND ra = 1 AND rb = 1 AND start IS NULL').bind(now + 4000, d.code).run();
    return json(await view(d.code), 200, cors);
  }
  if (dm && dm[3] === 'p' && req.method === 'POST') {
    const d = await duelGet(dm[1]), b = await body();
    if (!d) return err('Không có trận này', 404, cors);
    const side = d.a === me.id ? 'a' : d.b === me.id ? 'b' : null;
    if (!side) return err('Bạn không ở trong phòng này', 403, cors);
    const ok = Math.max(0, Math.min(10000, Number(b.ok) | 0)), n = Math.max(ok, Math.min(10000, Number(b.n) | 0));
    await DB.prepare(`UPDATE duels SET ok${side} = ?, n${side} = ? WHERE code = ?`).bind(ok, n, d.code).run();
    return json(await view(d.code), 200, cors);
  }
  /* Điểm solo kiểu Elo (người dùng 2026-12-20: "người thắng có điểm, người thua bị trừ điểm"): K = 32, tổng không đổi. */
  async function rate(d) {
    const claim = await DB.prepare('UPDATE duels SET rated = 1 WHERE code = ? AND rated = 0').bind(d.code).run();
    if (claim && claim.meta && claim.meta.changes === 0) return; // bên kia đã tính
    const v = duelView(d), get = async (id) => (await DB.prepare('SELECT r FROM elo WHERE player = ?').bind(id).first()) || { r: 1000 };
    const ra = (await get(d.a)).r, rb = (await get(d.b)).r;
    const sa = v.winner === 'a' ? 1 : v.winner === 'draw' ? 0.5 : 0;
    let da = Math.round(32 * (sa - 1 / (1 + Math.pow(10, (rb - ra) / 400))));
    let ga = da, gb = -da; // người đầu hàng bị trừ gấp đôi (người dùng 2026-12-21), người kia được cộng bình thường
    if (d.ff === 'a') ga = 2 * da; else if (d.ff === 'b') gb = -2 * da;
    ga = Math.max(ga, -ra); gb = Math.max(gb, -rb);
    const col = (s2) => (s2 === 1 ? 'w' : s2 === 0 ? 'l' : 'd');
    const up = (id, delta, s2) => DB.prepare(`INSERT INTO elo (player, r, ${col(s2)}) VALUES (?, ?, 1) ON CONFLICT(player) DO UPDATE SET r = r + ?, ${col(s2)} = ${col(s2)} + 1`).bind(id, 1000 + delta, delta);
    await DB.batch([up(d.a, ga, sa), up(d.b, gb, 1 - sa), DB.prepare('UPDATE duels SET da = ?, db = ? WHERE code = ?').bind(ga, gb, d.code)]);
  }
  if (path === '/api/elo' && req.method === 'GET') {
    const rows = (await DB.prepare('SELECT e.player, p.name, e.r, e.w, e.l, e.d FROM elo e JOIN players p ON p.id = e.player ORDER BY e.r DESC, e.w DESC, e.player ASC LIMIT 50').all()).results || [];
    const m = await DB.prepare('SELECT r, w, l, d FROM elo WHERE player = ?').bind(me.id).first();
    let mine = { rank: null, r: 1000, w: 0, l: 0, d: 0 };
    if (m) {
      const c = await DB.prepare('SELECT COUNT(*) AS n FROM elo WHERE r > ? OR (r = ? AND w > ?) OR (r = ? AND w = ? AND player < ?)').bind(m.r, m.r, m.w, m.r, m.w, me.id).first();
      mine = Object.assign({ rank: c.n + 1 }, m);
    }
    return json({ top: rows.map((r) => ({ name: r.name, r: r.r, w: r.w, l: r.l, d: r.d, me: r.player === me.id })), mine }, 200, cors);
  }
  if (path === '/api/duels' && req.method === 'GET') {
    const rows = (await DB.prepare(`SELECT d.*, pa.name AS an, pb.name AS bn, f.side AS ff FROM duels d JOIN players pa ON pa.id = d.a LEFT JOIN players pb ON pb.id = d.b
      LEFT JOIN duel_ff f ON f.code = d.code WHERE d.a = ? OR d.b = ? ORDER BY d.t DESC LIMIT 20`).bind(me.id, me.id).all()).results || [];
    const all = (await DB.prepare(`SELECT d.game, d.a, d.b, d.sa, d.sb, d.opts, f.side AS ff FROM duels d LEFT JOIN duel_ff f ON f.code = d.code
      WHERE (d.a = ? OR d.b = ?) AND d.sa IS NOT NULL AND d.sb IS NOT NULL`).bind(me.id, me.id).all()).results || [];
    const rec = { win: 0, lose: 0, draw: 0 };
    all.forEach((d) => { const v = duelView(Object.assign({ t: now }, d)); const mine = d.a === me.id ? 'a' : 'b'; rec[v.winner === 'draw' ? 'draw' : v.winner === mine ? 'win' : 'lose']++; });
    return json({ list: rows.map((r) => duelView(r)), rec }, 200, cors);
  }

  if (path === '/api/sync' && req.method === 'GET') {
    const r = await DB.prepare('SELECT sync, sync_t FROM players WHERE id = ?').bind(me.id).first();
    return json({ data: r.sync || null, t: r.sync_t || 0 }, 200, cors);
  }
  if (path === '/api/sync' && req.method === 'PUT') {
    const d = (await body()).data;
    if (typeof d !== 'string' || d.length > 262144) return err('Dữ liệu quá lớn', 413, cors);
    try { JSON.parse(d); } catch (e) { return err('Dữ liệu hỏng', 400, cors); }
    await DB.prepare('UPDATE players SET sync = ?, sync_t = ? WHERE id = ?').bind(d, now, me.id).run();
    return json({ t: now }, 200, cors);
  }

  return err('Không có đường này', 404, cors);
}

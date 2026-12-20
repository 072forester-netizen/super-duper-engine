/* 華語遊戲 · máy chủ xếp hạng + đồng bộ cho web trò chơi /choi (Cloudflare Worker + D1). v5.10.0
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
     GET  /api/sync                → {data, t}           tiến trình đã lưu
     PUT  /api/sync {data}         → {t}

   Biến môi trường: ALLOW_ORIGIN = các nguồn được gọi, cách nhau dấu phẩy (mặc định trang GitHub Pages của web).
   Ràng buộc D1: DB. */

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // bỏ I, O, 0, 1 cho dễ đọc
const WEEK = (t) => Math.floor((t + 8 * 3600e3 - 4 * 864e5) / (7 * 864e5)); // tuần bắt đầu 0 giờ thứ Hai giờ Đài Loan

/* Trò được xếp hạng: khóa hợp lệ, điểm thấp hơn là tốt hơn (low), và giới hạn hợp lý theo thời gian ván.
   max(score, sec): điểm cao nhất có thể đạt sau sec giây chơi (rộng tay, chỉ để chặn điểm vô lý). */
const LV7 = '[1-7]', AB = '(A1|A2|B1|B2|all)';
const GAMES = {
  tones:   { key: new RegExp('^' + LV7 + '$'), max: (sec) => 200 + sec * 60 },               // 1 từ ≤ 160 điểm, rơi ≥ 2 giây
  order:   { key: new RegExp('^' + AB + '$'), max: (sec) => 1 + sec / 4 },                   // số câu đúng, mỗi câu ≥ 4 giây
  pairs:   { key: /^(vi|py)[1-7]$/, low: true, min: 8000 },                                   // thời gian (ms), ≥ 8 giây và ≤ thời gian ván
  listen:  { key: new RegExp('^' + LV7 + '$'), max: (sec) => 25 + sec * 13 },                // mỗi câu ≤ 25 điểm, ≥ 2 giây
  parts:   { key: /^(build|fam|sound)$/, max: (sec) => 1 + sec / 2 },                        // số chữ đúng
  measure: { key: /^[1-4]$/, max: (sec) => 100 + sec * 25 },                                  // mỗi từ ≤ 40 điểm
  fill:    { key: new RegExp('^' + AB + '$'), max: (sec) => 20 + sec * 11 },                 // mỗi câu ≤ 20 điểm
  chain:   { key: new RegExp('^' + LV7 + '$'), max: (sec) => 2 + sec },                      // số từ nối được
  nums:    { key: /^(price|time|date|phone|order|item|serial|model|plate|mix)[1-4]$/, max: (sec) => 25 + sec * 13 },
  opp:     { key: /^(t|g|mix)[1-7]$/, max: (sec) => 25 + sec * 13 }
};
// hệ số cấp cho điểm tổng: A1 ×1 … C2+ ×2,2 (khóa kết thúc bằng số cấp 1–7); Xếp câu/Điền A1–B2 theo tên cấp; còn lại (Trộn, Ghép bộ thủ) ×1,3
const WEIGHT = `CASE WHEN key = 'A1' THEN 1.0 WHEN key = 'A2' THEN 1.2 WHEN key = 'B1' THEN 1.4 WHEN key = 'B2' THEN 1.6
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
    const period = url.searchParams.get('period') === 'all' ? 'all' : String(WEEK(now));
    const me = await auth();
    const sql = `WITH p AS (
        SELECT player, (CASE WHEN game = 'pairs' THEN 1000.0 * MIN(score) OVER w / score ELSE 1000.0 * score / MAX(score) OVER w END) * (${WEIGHT}) AS pts
        FROM best WHERE period = ? WINDOW w AS (PARTITION BY game, key)),
      t AS (SELECT player, CAST(ROUND(SUM(pts)) AS INTEGER) AS pts, COUNT(*) AS boards FROM p GROUP BY player)`;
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

  if (path === '/api/me' && req.method === 'GET') return json({ name: me.name }, 200, cors);

  if (path === '/api/name' && req.method === 'POST') {
    const name = cleanName((await body()).name);
    if (!name) return err('Tên cần 2–16 ký tự, không chứa từ xấu, email hay số điện thoại', 400, cors);
    await DB.prepare('UPDATE players SET name = ? WHERE id = ?').bind(name, me.id).run();
    return json({ name }, 200, cors);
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

  if (path === '/api/score' && req.method === 'POST') {
    const b = await body(), G = GAMES[b.game], key = String(b.key || ''), score = Number(b.score);
    if (!G || !G.key.test(key) || !Number.isInteger(score) || score <= 0 || score > 1e7) return err('Điểm không hợp lệ', 400, cors);
    if (now - me.last_score < 3000) return err('Gửi điểm quá nhanh', 429, cors);
    const run = await DB.prepare('SELECT t0 FROM runs WHERE id = ? AND player = ?').bind(String(b.run || ''), me.id).first();
    if (!run) return err('Vé ván chơi không có hoặc đã dùng', 400, cors);
    await DB.prepare('DELETE FROM runs WHERE id = ?').bind(String(b.run)).run(); // vé chỉ dùng một lần
    const ms = now - run.t0, sec = ms / 1000;
    if (ms > 3 * 3600e3) return err('Ván quá lâu', 400, cors);
    const ok = G.low ? score >= G.min && score <= ms + 2000 : score <= G.max(sec);
    if (!ok) return err('Điểm không hợp lý với thời gian chơi', 400, cors);
    const up = (period) => DB.prepare(`INSERT INTO best (player, game, key, period, score, t) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(player, game, key, period) DO UPDATE SET score = excluded.score, t = excluded.t
      WHERE excluded.score ${G.low ? '<' : '>'} best.score`).bind(me.id, b.game, key, period, score, now);
    await DB.batch([up('all'), up(String(WEEK(now))), DB.prepare('UPDATE players SET last_score = ? WHERE id = ?').bind(now, me.id)]);
    return json({ ok: true }, 200, cors);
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

/* 華語遊記 v5.11.0 · Trang trò chơi tiếng Trung, đặt trong /games của web học và web riêng /choi.
   Dùng chung cài đặt (pinyin, sáng/tối, màu thanh, tốc độ đọc) với web học qua localStorage 'tocfl.v1' (chỉ đọc).
   Kỷ lục, câu đã gặp và sổ học lưu ở 'tocfl.games' và tự đồng bộ giữa các máy qua gist của web học (file tocfl-games.json).
   v5.6.0: câu chơi sai không còn gửi sang Ôn tập của web học; chỉ gặp lại ở ván sau trong trò chơi. */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mem = {};
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }
  };
  const readJSON = (k, d) => { try { return JSON.parse(ls.get(k)) || d; } catch (e) { return d; } };
  /* Hai bản web dùng chung mã này (v5.9.0, người dùng 2026-12-20 "web riêng, tách hẳn"):
     - /games: trong web học, đọc cài đặt của web học, lưu ở 'tocfl.*'.
     - /choi: web CHỈ có trò chơi, không nút sang web học, không đọc gì của web học; lưu riêng ở 'choi.*',
       có trang Đồng bộ và Xếp hạng của riêng nó. Trang /choi đặt window.GAME_SITE trước khi nạp games.js. */
  const SITE = Object.assign({ solo: false, base: '' }, window.GAME_SITE || {});
  const NS = SITE.solo ? 'choi' : 'tocfl';
  const GKEY = NS + '.games';

  /* ---------- cài đặt dùng chung với web học ---------- */
  const MAIN = SITE.solo ? {} : readJSON('tocfl.v1', {});
  const SET = Object.assign({ pinyin: true, theme: 'auto', rate: 0.85, tones: true }, MAIN.settings || {});
  const G = readJSON(GKEY, {});
  /* Không lặp câu (người dùng 2026-12-19): câu trả lời ĐÚNG thì 7 ngày sau mới gặp lại; câu SAI gặp lại ngay ván sau
     (xếp lên đầu). Nhớ theo từng trò ở G.seen[trò][khóa] = [ngày, 1 đúng / 0 sai]. Hết câu mới thì mới dùng câu cũ nhất. */
  const REST = 7;
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
  (function prune() {
    const d = today();
    Object.values(G.seen || {}).forEach((S) => Object.keys(S).forEach((k) => { if (S[k][1] && d - S[k][0] >= REST) delete S[k]; }));
  })();
  /* Solo đấu trực tiếp (v5.11.0, chỉ /choi): trong ván đấu, Math.random dùng hạt giống chung của phòng để hai người gặp cùng bộ câu,
     và không dùng lịch sử câu đã gặp của riêng mình (seenOf trả sổ tạm). */
  const DUEL = { on: false, pend: null, done: null, code: '', game: '', seen: {}, ok: 0, n: 0 };
  const RAND0 = Math.random;
  function seedRand(seed) {
    let a = seed >>> 0;
    Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function duelOff() { DUEL.on = false; Math.random = RAND0; document.documentElement.classList.remove('duel-mix', 'duel'); applySettings(); }
  const seenOf = (game) => {
    if (DUEL.on) return (DUEL.seen[game] = DUEL.seen[game] || {});
    G.seen = G.seen || {}; return (G.seen[game] = G.seen[game] || {});
  };
  function fresh(game, list, key) {
    const S = seenOf(game), d = today(), bad = [], neu = [], rest = [];
    for (const x of list) {
      const r = S[key(x)];
      if (!r || (r[1] && d - r[0] >= REST)) neu.push(x); else if (!r[1]) bad.push(x); else rest.push([r[0], Math.random(), x]);
    }
    rest.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return shuffle(bad).concat(shuffle(neu), rest.map((r) => r[2]));
  }
  function mark(game, k, ok) { seenOf(game)[k] = [today(), ok ? 1 : 0]; note(game, k, ok); saveG(); deskLog(game, k, ok); duelTick(ok); }
  /* Sổ lỗi chung (2.21.0, người dùng 2026-12-23 "Sổ lỗi chung cho mọi trò"): câu sai ở trò nào cũng vào G.note, kể cả lúc đấu.
     G.note['trò:khóa'] = [bậc, ngày tới hạn, giờ đổi gần nhất (giây), dữ liệu câu nếu đề tự sinh].
     Sai → bậc 0, ôn ngay hôm nay. Đúng khi tới hạn → nghỉ 3 ngày, rồi 7 ngày, đúng lần thứ ba thì ra khỏi sổ (bậc 3, giữ 30 ngày để máy khác biết).
     Trò mới gọi mark() là câu sai tự vào sổ; thêm cách hỏi lại vào AGQ (trò 溫 Ôn câu sai). */
  const NOTE_GAP = [0, 3, 7], NOTE_OUT = 3, nowS = () => Math.floor(Date.now() / 1000);
  function note(game, k, ok, x, due) {
    const id = game + ':' + k, r = G.note[id], d = today();
    if (due == null) abAdd(game, String(k), ok, x);
    if (!ok) { G.note[id] = [0, due || d, nowS()].concat(x || (r && r[3]) || []); return; }
    if (!r || r[0] >= NOTE_OUT || r[1] > d) return;
    const st = r[0] + 1;
    G.note[id] = st >= NOTE_OUT ? [NOTE_OUT, 0, nowS()] : [st, d + NOTE_GAP[st], nowS()].concat(r[3] || []);
  }
  G.abil = Object.assign({ a: [], h: {} }, G.abil);
  G.note = G.note || {};
  G.again = G.again || { n: 10, d: 0 };   // d: ngày gần nhất đã xong ván ôn
  (function pruneNote() {   // sổ giữ tối đa 500 câu gần đây nhất
    const all = Object.entries(G.note), old = nowS() - 30 * 86400;
    const open = all.filter(([, r]) => r[0] < NOTE_OUT).sort((a, b) => b[1][2] - a[1][2]).slice(0, 500);
    G.note = Object.fromEntries(open.concat(all.filter(([, r]) => r[0] >= NOTE_OUT && r[2] > old)));
  })();
  G.pinyin = G.pinyin == null ? SET.pinyin : G.pinyin;
  G.tones = G.tones || { best: 0, lv: 2 };
  G.order = G.order || { best: 0, lv: 'all', done: 0 };
  G.taipei = G.taipei || { stars: {} };
  G.talk = G.talk || { th: 'all', lv: 'all', best: {} };
  G.pairs = G.pairs || { lv: 2, mode: 'hz', best: {} };
  if (!/^(hz|nv)$/.test(G.pairs.mode)) G.pairs.mode = 'hz';   // trước 2.39.0 là 'vi', 'py' (thẻ úp cả hai bên); kỷ lục cũ vẫn nằm trong best
  G.parts = G.parts || { lay: 'all', best: 0 };
  G.listen = G.listen || { lv: 2, show: 'hz', best: {} };
  G.measure = G.measure || { lv: 2, best: {} };
  G.fill = G.fill || { lv: 'A2', src: 'all', best: {} };
  G.chain = G.chain || { lv: 2, best: {} };
  G.nums = G.nums || { lv: 2, kind: 'mix', best: {} };
  G.opp = G.opp || { lv: 2, kind: 't', best: {} };
  G.conv = G.conv || { len: 20, best: {} };
  let EX = null;   // 考 Kỳ thi TOCFL (games/exam.js), dựng ở cuối tệp
  let MC = null;   // Thử nói bằng micro (games/mic.js), dựng ở cuối tệp
  let HX = null, hxFrom = '#/', wasPage = '';   // 象 Bộ thủ bằng hình (games/hinh.js), dựng ở cuối tệp
  let DY = null;   // 程 Hành trình mỗi ngày (games/day.js), dựng ở cuối tệp
  /* Bắt thanh điệu, Xếp câu (2.35.0): bl = kỷ lục từng cấp, để Chỉ số tính theo cấp đã đạt kỷ lục chứ không theo nút đang chọn.
     Kỷ lục từ bản cũ không ghi cấp: tìm cấp trong bảng tuần, không có thì lấy cấp đang chọn, ghi lại một lần. */
  function bestLv(g) {
    const S = G[g], bl = S.bl = S.bl || {}; if (!(S.best > Math.max(0, ...Object.values(bl)))) return;
    const wk = Object.entries((G.week || {}).b || {}).find(([k, v]) => k.startsWith(g + '|') && v === S.best), lv = wk ? wk[0].split('|')[1] : String(S.lv || (g === 'tones' ? 2 : 'all'));
    bl[lv] = S.best;
  }
  bestLv('tones'); bestLv('order');
  let syncLater = () => {};
  const saveG = () => { ls.set(GKEY, JSON.stringify(G)); syncLater(); };

  /* ---------- Tiến độ truyện Giao tiếp (v2.2.1) ----------
     Lưu ở 'choi.world2', đồng bộ cùng tiến trình trò chơi. games.js giữ bản duy nhất, đưa sang Talk.open.
     flags: điều đã xảy ra, giá trị là lúc xảy ra (giây), số âm là lúc bị quên vì chơi lại chương; bản cũ ghi 1.
     at: lúc chơi gần nhất của từng chương; rt: lúc ván đang dở (run) đổi gần nhất. */
  const SV = Object.assign({ flags: {}, rels: {}, ends: {}, last: {}, at: {}, run: null, rt: 0, role: '' }, readJSON('choi.world2', {}));
  const storyKeep = () => ls.set('choi.world2', JSON.stringify(SV));
  const storySave = () => { storyKeep(); syncLater(); };
  function storyOut() { const o = Object.assign({}, SV); delete o.role; return o; } // vai đang mở là của từng máy
  function mergeStory(R) {
    if (!R || typeof R !== 'object') return;
    const each = (m, fn) => Object.entries(m || {}).forEach(([k, v]) => fn(k, v)), newer = (R.rt || 0) > (SV.rt || 0);
    each(R.flags, (k, v) => { const l = SV.flags[k] || 0, d = Math.abs(v) - Math.abs(l); if (d > 0 || (!d && v > l)) SV.flags[k] = v; });
    each(R.ends, (k, l) => { SV.ends[k] = [...new Set((SV.ends[k] || []).concat(l))]; });
    // thiện cảm và kết gần nhất của một chương: theo máy chơi chương đó sau
    ['rels', 'last'].forEach((m) => each(R[m], (k, v) => { if (!(k in SV[m]) || ((R.at || {})[k] || 0) > (SV.at[k] || 0)) SV[m][k] = v; }));
    each(R.at, (k, v) => { if (v > (SV.at[k] || 0)) SV.at[k] = v; });
    // sức người chơi: theo máy đã trả lời nhiều lượt hơn; câu đã gặp: lấy số lớn hơn
    if (R.est && (!SV.est || R.est.n > SV.est.n || (R.est.n === SV.est.n && R.est.t > SV.est.t))) SV.est = R.est;
    if (R.seen) { SV.seen = SV.seen || {}; each(R.seen, (k, v) => { const l = SV.seen[k]; SV.seen[k] = l ? l.map((n, i) => Math.max(n, v[i] || 0)) : v; }); }
    if (R.tie) SV.tie = newer ? Object.assign({}, SV.tie, R.tie) : Object.assign({}, R.tie, SV.tie);
    // cặp dễ nhầm chờ gặp lại (AGAIN trong story.js): từng cặp theo máy đổi nó sau (t)
    if (R.rv) {
      const A = SV.rv = Object.assign({ c: 0, m: {}, ok: {}, t: {} }, SV.rv), T = R.rv.t || {}, late = (k) => (T[k] || 0) > (A.t[k] || 0);
      const pick = (f) => Object.fromEntries(Object.entries(A[f]).filter(([k]) => !late(k)).concat(Object.entries(R.rv[f] || {}).filter(([k]) => late(k))));
      const m = pick('m'), ok = pick('ok'); A.m = m; A.ok = ok; A.c = Math.max(A.c, R.rv.c || 0);
      each(T, (k, v) => { if (late(k)) A.t[k] = v; });
    }
    // ván đang dở: theo máy chơi sau; mở đúng vai của ván đó
    if (newer || (!SV.rt && !SV.run && R.run)) { SV.run = R.run || null; SV.rt = R.rt || 0; if (SV.run) SV.role = ''; }
    storyKeep();
  }

  /* ---------- Đồng bộ tiến trình trò chơi giữa các máy (v5.6.0, người dùng 2026-12-20) ----------
     Dùng chung gist riêng tư và mã token mà web học đã bật ở Cài đặt > Đồng bộ (localStorage 'tocfl.sync').
     Trang trò chơi tự đọc và ghi file riêng 'tocfl-games.json' trong gist đó, mỗi lần mở trang, sau mỗi câu (gom 6 giây)
     và khi rời trang. Chỉ gửi thành tích: kỷ lục, sao, câu đã gặp, câu cần gặp lại, sổ chữ, sổ bộ thủ.
     Cài đặt từng máy (nhạc, âm, pinyin, cấp đang chọn, phím tắt) không đồng bộ.
     Bản cũ để trò chơi trong 'games' của tocfl-progress.json: vẫn đọc và gộp vào, để không mất dữ liệu cũ. */
  function gamesOut() {
    const o = {};
    if (G.tones) o.tones = { best: G.tones.best || 0, runs: G.tones.runs || 0, bl: G.tones.bl || {} };
    if (G.order) o.order = { best: G.order.best || 0, done: G.order.done || 0, bl: G.order.bl || {} };
    if (G.taipei) o.taipei = { stars: G.taipei.stars || {} };
    if (G.pairs) o.pairs = { best: G.pairs.best || {} };
    if (G.parts) o.parts = { best: G.parts.best || 0, bm: G.parts.bm || {}, k: G.parts.k || {} };
    if (G.rad) o.rad = { k: G.rad.k || {} };
    ['listen', 'measure', 'fill', 'chain', 'nums', 'opp', 'talk', 'conv'].forEach((k) => { if (G[k]) o[k] = { best: G[k].best || {} }; });
    if (G.conv.last) o.conv.last = G.conv.last;
    if (EX) o.exam = EX.out();
    if (DY) o.day = DY.out();
    if (G.nums && G.nums.redo) o.nums.redo = G.nums.redo;
    if (G.seen) o.seen = G.seen;
    o.note = G.note; o.again = { d: G.again.d };
    o.abil = { a: G.abil.a, h: G.abil.h };
    if (G.week) o.week = G.week;
    const C = SITE.solo ? null : readJSON('tocfl.canh', null);   // 景 Khung cảnh 3D: cả bản tiến độ, bản nào lưu sau (t) thì thắng
    if (C && C.t) o.canh = C;
    if (SITE.talk2) o.story = storyOut();
    return o;
  }
  function mergeGames(R) {
    if (!R || typeof R !== 'object') return false;
    const before = JSON.stringify(gamesOut());
    const sec = (k) => (G[k] = G[k] || {});
    const max = (o, k, v) => { if ((v || 0) > (o[k] || 0)) o[k] = v; };
    const maxMap = (o, k, m) => { o[k] = o[k] || {}; Object.entries(m || {}).forEach(([x, v]) => max(o[k], x, v)); };
    if (R.tones) { max(sec('tones'), 'best', R.tones.best); max(sec('tones'), 'runs', R.tones.runs); maxMap(G.tones, 'bl', R.tones.bl); bestLv('tones'); }
    if (R.order) { max(sec('order'), 'best', R.order.best); max(sec('order'), 'done', R.order.done); maxMap(G.order, 'bl', R.order.bl); bestLv('order'); }
    if (R.taipei) maxMap(sec('taipei'), 'stars', R.taipei.stars);
    ['listen', 'measure', 'fill', 'chain', 'nums', 'opp', 'talk', 'conv'].forEach((k) => { if (R[k]) maxMap(sec(k), 'best', R[k].best); });
    if (R.conv && R.conv.last && (!G.conv.last || R.conv.last.t > G.conv.last.t)) G.conv.last = R.conv.last;   // Nghe hội thoại: điểm TOCFL của ván gần nhất
    // câu đã gặp: mỗi khóa giữ bản ghi có ngày mới hơn (cùng ngày: lần sai thắng, để câu đó còn gặp lại)
    Object.entries(R.seen || {}).forEach(([gm, m]) => {
      const S = seenOf(gm);
      Object.entries(m || {}).forEach(([k, v]) => { if (Array.isArray(v) && (!S[k] || v[0] > S[k][0] || (v[0] === S[k][0] && !v[1] && S[k][1]))) S[k] = v; });
    });
    if (R.nums && Array.isArray(R.nums.redo)) { // Nghe số: câu sai của máy khác, bỏ câu máy này đã trả lời đúng sau đó
      const N = sec('nums'), sn = seenOf('nums'), kq = (q) => q.k + q.lv + '|' + q.a, have = new Set((N.redo || []).map(kq));
      N.redo = (N.redo || []).concat(R.nums.redo.filter((q) => q && q.a && !have.has(kq(q)) && !(sn[kq(q)] && sn[kq(q)][1]))).slice(-60);
    }
    // sổ lỗi chung: từng câu theo máy đổi nó sau
    Object.entries(R.note || {}).forEach(([k, v]) => { const l = G.note[k]; if (Array.isArray(v) && (!l || v[2] > l[2])) G.note[k] = v; });
    if (R.exam && EX) EX.merge(R.exam);
    if (R.again) max(G.again, 'd', R.again.d);
    if (R.abil) abMerge(R.abil);
    if (R.day && DY) DY.merge(R.day);
    if (R.pairs) { // Lật cặp: thời gian ít hơn là tốt hơn
      const b = (sec('pairs').best = sec('pairs').best || {});
      Object.entries(R.pairs.best || {}).forEach(([x, v]) => { if (v && (!b[x] || v < b[x])) b[x] = v; });
    }
    if (R.parts) {
      const P = sec('parts'); max(P, 'best', R.parts.best); maxMap(P, 'bm', R.parts.bm);
      P.k = P.k || {}; // sổ chữ: giữ bản có nhiều lần trả lời hơn
      Object.entries(R.parts.k || {}).forEach(([hz, r]) => { const l = P.k[hz]; if (Array.isArray(r) && (!l || r[0] + r[1] > l[0] + l[1])) P.k[hz] = r; });
    }
    if (R.rad) { // bộ thủ: giữ bản có ngày đến hạn muộn hơn (ôn gần đây hơn)
      const D = sec('rad'); D.k = D.k || {};
      Object.entries(R.rad.k || {}).forEach(([n, r]) => { const l = D.k[n]; if (Array.isArray(r) && (!l || r[1] > l[1])) D.k[n] = r; });
    }
    if (!SITE.solo && R.canh && R.canh.t && R.canh.t > ((readJSON('tocfl.canh', null) || {}).t || 0)) ls.set('tocfl.canh', JSON.stringify(R.canh));
    if (SITE.talk2) mergeStory(R.story);
    const changed = JSON.stringify(gamesOut()) !== before;
    if (R.week) mergeWeek(R.week);
    if (changed) ls.set(GKEY, JSON.stringify(G));
    return changed;
  }
  const GSync = (() => {
    const KEY = NS + '.sync', FILE = NS + '-games.json', MAIN_FILE = SITE.solo ? '-' : 'tocfl-progress.json', API = 'https://api.github.com';
    const DESC = SITE.solo ? '華語遊記 — tiến trình trò chơi (đồng bộ tự động)' : 'TOCFL B — tiến độ học (đồng bộ tự động)';
    let timer = null, busy = null, lastBody = '';
    const cfg = () => readJSON(KEY, null);
    const on = () => { const c = cfg(); return !!(c && c.token); };
    const info = { last: 0, error: null };
    async function gh(c, path, opt) {
      const r = await fetch(API + path, Object.assign({}, opt, {
        headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }
      }));
      if (r.status === 401) throw new Error('Mã token sai hoặc đã hết hạn');
      if (r.status === 403 || r.status === 404) throw new Error('Token không có quyền gist (' + r.status + ')');
      if (!r.ok) throw new Error('GitHub lỗi ' + r.status);
      return r.json();
    }
    const body = () => JSON.stringify({ v: 1, games: gamesOut() });
    async function fileText(f) { return f.truncated ? (await fetch(f.raw_url)).text() : f.content; }
    async function run() {
      const c = cfg();
      if (!c || !c.token) return false;
      if (!c.gistId) { // web học chưa tạo gist: tìm gist có sẵn, chưa có thì tạo (web học sẽ dùng chung gist này)
        for (let page = 1; page <= 3 && !c.gistId; page++) {
          const list = await gh(c, '/gists?per_page=100&page=' + page);
          const g = list.find((x) => x.files && (x.files[MAIN_FILE] || x.files[FILE]));
          if (g) c.gistId = g.id;
          if (list.length < 100) break;
        }
        if (!c.gistId) c.gistId = (await gh(c, '/gists', { method: 'POST', body: JSON.stringify({ description: DESC, public: false, files: { [FILE]: { content: body() } } }) })).id;
        const now = cfg() || c; now.gistId = c.gistId; ls.set(KEY, JSON.stringify(now));
      }
      const g = await gh(c, '/gists/' + c.gistId);
      const files = g.files || {};
      let changed = false, remote = '';
      if (files[FILE]) {
        try { remote = await fileText(files[FILE]); changed = mergeGames(JSON.parse(remote).games) || changed; } catch (e) { remote = ''; }
      }
      if (files[MAIN_FILE] && !files[MAIN_FILE].truncated) { // dữ liệu trò chơi cũ nằm trong file của web học
        try { changed = mergeGames(JSON.parse(files[MAIN_FILE].content).games) || changed; } catch (e) { /* bỏ qua */ }
      }
      const b = body();
      if (b !== remote && b !== lastBody) await gh(c, '/gists/' + c.gistId, { method: 'PATCH', body: JSON.stringify({ files: { [FILE]: { content: b } } }) });
      lastBody = b; info.last = Date.now(); info.error = null;
      return changed;
    }
    function now() {
      if (busy) return busy;
      busy = run().catch((e) => { info.error = e.message; return false; }).finally(() => { busy = null; footNote(); });
      return busy;
    }
    return {
      on, info, now,
      cfg, later() { if (!on()) return; clearTimeout(timer); timer = setTimeout(now, 6000); },
      start() {
        if (!on() || this.started) return;
        this.started = true;
        syncLater = () => this.later();
        const refresh = (c) => { if (c && !location.hash.replace(/^#\/?/, '')) route(); };
        now().then(refresh);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'hidden') { if (timer) { clearTimeout(timer); timer = null; now(); } }
          else if (Date.now() - info.last > 60000) now().then(refresh);
        });
        window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); timer = null; now(); } });
      }
    };
  })();
  /* ---------- Xếp hạng online + đồng bộ qua máy chủ riêng (chỉ web /choi, v5.9.0) ----------
     Máy chủ: Cloudflare Worker trong server/ (người dùng chọn 2026-12-20). Địa chỉ ở window.GAME_SITE.api của choi/index.html;
     chưa có địa chỉ thì mọi thứ chỉ lưu trên máy. Người chơi không có tài khoản: máy chủ cấp một MÃ KHÔI PHỤC 10 ký tự,
     vừa là chìa khóa gửi điểm, vừa để mở lại tiến trình trên máy khác. Chỉ lưu biệt danh, không email, không thông tin cá nhân.
     Chống gian lận: trước mỗi ván xin máy chủ một vé (Rank.begin), máy chủ tự tính thời gian ván từ vé và chỉ nhận điểm
     hợp lý với thời gian đó (xem LIMIT trong server/worker.js). Tuần tính từ 0 giờ thứ Hai giờ Đài Loan. */
  const weekNo = (t = Date.now()) => Math.floor((t + 8 * 3600e3 - 4 * 864e5) / (7 * 864e5)); // 1970-01-05 là thứ Hai
  const LOWER = { pairs: 1 }; // Lật cặp: thời gian ít hơn là tốt hơn
  const better = (g, a, b) => (b == null ? true : LOWER[g] ? a < b : a > b);
  function mergeWeek(W) {
    if (!W || !W.w || !W.b) return;
    const L = G.week;
    if (!L || W.w > L.w) { G.week = { w: W.w, b: Object.assign({}, W.b) }; return; }
    if (W.w < L.w) return;
    Object.entries(W.b).forEach(([k, v]) => { if (better(k.split('|')[0], v, L.b[k])) L.b[k] = v; });
  }
  function scoreRun(game, key, score) {
    if (DUEL.on && DUEL.game === game) { duelFinish(score); return; }
    if (!(score > 0)) return;
    const w = weekNo();
    if (!G.week || G.week.w !== w) G.week = { w, b: {} };
    const k = game + '|' + key;
    if (better(game, score, G.week.b[k])) G.week.b[k] = score;
    Rank.submit(game, String(key), score);
  }
  const ANIMALS = ['Gấu trúc', 'Hổ', 'Rồng', 'Phượng', 'Sếu', 'Cá chép', 'Thỏ', 'Mèo', 'Khỉ', 'Ngựa', 'Hạc', 'Sóc', 'Cáo', 'Rùa', 'Chim sẻ', 'Gấu'];
  const Rank = (() => {
    const API = String(SITE.api || '').replace(/\/$/, '');
    const MEK = NS + '.me';
    const me = () => {
      let m = readJSON(MEK, null);
      if (!m || !m.name) { m = Object.assign(m || {}, { name: ANIMALS[Math.floor(Math.random() * ANIMALS.length)] + ' ' + (10 + Math.floor(Math.random() * 90)) }); ls.set(MEK, JSON.stringify(m)); }
      return m;
    };
    const setMe = (m) => ls.set(MEK, JSON.stringify(m));
    async function call(path, opt = {}) {
      const m = me(), h = { 'Content-Type': 'application/json' };
      if (m.code) h.Authorization = 'Bearer ' + m.code;
      const r = await fetch(API + path, { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined }).catch(() => { throw new Error('Chưa kết nối được máy chủ, hãy kiểm tra mạng'); });
      let j = null; try { j = await r.json(); } catch (e) { /* trống */ }
      if (!r.ok) { const e = new Error((j && j.error) || 'Máy chủ lỗi ' + r.status); e.data = j; throw e; }
      return j;
    }
    let hi = null;
    // lần đầu: xin máy chủ mã khôi phục (máy chủ chỉ lưu bản băm của mã)
    const ready = () => {
      if (!API || !SITE.solo) return Promise.reject(new Error('off'));
      if (me().code) return Promise.resolve(me());
      return hi || (hi = call('/api/hello', { method: 'POST', body: { name: me().name } })
        .then((j) => { const m = me(); m.code = j.code; m.name = j.name; setMe(m); return m; })
        .finally(() => { hi = null; }));
    };
    let ticket = null;
    return {
      on: () => !!(API && SITE.solo), me, setMe, call, ready,
      begin() { if (!this.on()) return; ticket = ready().then(() => call('/api/run', { method: 'POST' })).then((j) => j.run).catch(() => null); },
      submit(game, key, score) {
        if (!this.on() || !ticket) return;
        const t = ticket; ticket = null;
        t.then((run) => run && call('/api/score', { method: 'POST', body: { run, game, key, score } })).then(() => setTimeout(tierCheck, 1500)).catch(() => {});
      },
      async rename(name) {
        await ready();
        try { const j = await call('/api/name', { method: 'POST', body: { name } }); const m = me(); m.name = j.name; m.nextRename = j.nextRename || 0; setMe(m); return j.name; }
        catch (e) { if (e.data && e.data.nextRename) { const m = me(); m.nextRename = e.data.nextRename; setMe(m); } throw e; }
      },
      async restore(code) {
        const c = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
        const r = await fetch(API + '/api/me', { headers: { Authorization: 'Bearer ' + c } });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error || 'Mã không đúng');
        setMe({ code: c, name: j.name }); ls.set(NS + '.bang', '{}'); // bảng đã lưu là của người chơi cũ
        return j.name;
      },
      duelScore(code, score, round, forfeit) { const t = ticket; ticket = null; return (t || Promise.resolve(null)).then((run) => call('/api/duel/' + code + '/score', { method: 'POST', body: { run, score, round, forfeit: !!forfeit } })); },
      overall: (period) => call('/api/overall?period=' + period),
      top: (game, key, period) => call('/api/top?game=' + encodeURIComponent(game) + '&key=' + encodeURIComponent(key) + '&period=' + period)
    };
  })();
  /* đồng bộ tiến trình của web /choi qua máy chủ (thay cho gist của web học): GET → gộp → PUT */
  const SSync = (() => {
    let timer = null, busy = null, lastBody = '';
    const info = { last: 0, error: null };
    const on = () => Rank.on();
    const body = () => JSON.stringify({ v: 1, games: gamesOut() });
    async function run() {
      await Rank.ready();
      const r = await Rank.call('/api/sync');
      let changed = false;
      if (r && r.data) { try { changed = mergeGames(JSON.parse(r.data).games); } catch (e) { /* bỏ qua */ } }
      const b = body();
      if (b !== (r && r.data) && b !== lastBody) await Rank.call('/api/sync', { method: 'PUT', body: { data: b } });
      lastBody = b; info.last = Date.now(); info.error = null;
      return changed;
    }
    function now() {
      if (busy) return busy;
      busy = run().catch((e) => { info.error = e.message; return false; }).finally(() => { busy = null; footNote(); });
      return busy;
    }
    return {
      on, info, now,
      later() { if (!on()) return; clearTimeout(timer); timer = setTimeout(now, 6000); },
      start() {
        if (!on() || this.started) return;
        this.started = true;
        syncLater = () => this.later();
        const refresh = (c) => { if (!c) return; if (!location.hash.replace(/^#\/?/, '')) route(); else if (window.Talk) Talk.refresh(); };
        now().then(refresh);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'hidden') { if (timer) { clearTimeout(timer); timer = null; now(); } }
          else if (Date.now() - info.last > 60000) now().then(refresh);
        });
        window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); timer = null; now(); } });
      }
    };
  })();
  const Sync = SITE.solo ? SSync : GSync;
  /* ---------- Solo đấu trực tiếp: phòng, đối thủ đang chơi, kết quả (v5.11.0, người dùng 2026-12-20 chọn "Đấu trực tiếp cùng lúc") ----------
     Máy chủ (server/worker.js /api/duel…) giữ phòng 6 ký tự. Hai người bấm Sẵn sàng → máy chủ đặt giờ bắt đầu chung →
     cùng đếm ngược rồi vào trò với cùng hạt giống. Lúc chơi mỗi câu gửi tiến độ (số câu đúng/đã trả lời), mỗi 1,5 giây hỏi tiến độ đối thủ. */
  const VS_GAMES = { tones: 'Bắt thanh điệu', order: 'Xếp câu', pairs: 'Lật cặp', listen: 'Nghe chọn chữ', parts: 'Ghép bộ thủ', measure: 'Lượng từ', fill: 'Điền từ', chain: 'Nối chữ', nums: 'Nghe số', opp: 'Trái nghĩa, đồng nghĩa' };
  const VS_LOW = { pairs: 1 };
  VS_GAMES.mix = 'Hỗn hợp';
  /* Solo Hỗn hợp (người dùng 2026-12-20): 3 hoặc 5 vòng, mỗi vòng một trò bốc từ hạt giống phòng; thắng nhiều vòng hơn thì thắng trận.
     mixList PHẢI giống hệt hàm cùng tên trong server/worker.js. */
  const MIX_POOL = ['opp', 'listen', 'fill', 'nums', 'order', 'parts', 'tones', 'measure', 'chain']; // không có Lật cặp: Hỗn hợp tắt nghĩa tiếng Việt và pinyin
  function mixList(seed, n) {
    let a = seed >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const x = MIX_POOL.slice();
    for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    return x.slice(0, n);
  }
  // tùy chọn của từng trò trong vòng Hỗn hợp (người dùng 2026-12-21): 1 mạng, cấp cao nhất trò đó có, chế độ trộn
  function mixOpts(game) {
    return Object.assign({ life: '3' }, {
      fill: { lv: 'B2', src: 'all' }, order: { lv: 'B2' }, opp: { kind: 'mix', lv: '7' }, nums: { kind: 'mix', lv: '4' }, listen: { lv: '7', show: 'hz' },
      parts: { mode: 'build', lv: '4', src: 'all' }, measure: { lv: '4' }, tones: { lv: '7' }, chain: { lv: '7' }
    }[game]);
  }
  function startMixRound(i) {
    const M = DUEL.mix, game = M.list[i];
    const opts = mixOpts(game);
    DUEL.pend = { code: M.code, game, seed: (M.seed + (i + 1) * 7919) >>> 0, opts, vs: M.vs, round: i };
    const G2 = (G[game] = G[game] || {});
    Object.entries(opts).forEach(([k, v]) => { G2[k] = /^\d+$/.test(v) ? +v : v; });
    location.hash = '#/' + game;
  }
  let vsTimer = 0, vsSent = 0, vsLast = 0;
  const vsUrl = (code) => location.origin + location.pathname + '#/duel/' + code;
  function vsStop() { clearInterval(vsTimer); vsTimer = 0; const el = $('#gm-vs'); if (el) el.remove(); }
  function vsPaint(d) {
    const el = $('#gm-vs'); if (!el || !d) return;
    const o = d.role === 'a' ? d.b : d.a, p = d.role === 'a' ? d.live.b : d.live.a;
    const rd = DUEL.mix ? `Vòng ${(DUEL.round || 0) + 1}/${DUEL.mix.list.length} · ` : '';
    const gone = d.ff && d.ff !== d.role;
    if (gone && DUEL.on && !DUEL.oppFF) { DUEL.oppFF = true; document.documentElement.classList.remove('duel'); } // đối thủ đã thua: nút trở lại "Dừng", bấm là xong trận
    el.innerHTML = `${rd}<span class="zh">鬥</span> ${esc(o ? o.name : 'Đối thủ')}: ${gone ? '<b>đã đầu hàng</b>' : `đúng <b>${p.ok}</b>/${p.n}${o && o.played ? ' · xong' : ''}`}`;
  }
  function vsShow() {
    vsStop();
    document.body.insertAdjacentHTML('beforeend', '<div class="gm-vs" id="gm-vs" aria-live="off"></div>');
    vsPaint(DUEL.vs);
    vsTimer = setInterval(() => { if (Date.now() - vsSent > 1200) Rank.call('/api/duel/' + DUEL.code).then(vsPaint).catch(() => {}); }, 1500);
  }
  function duelTick(ok) {
    if (!DUEL.on) return;
    DUEL.n++; if (ok) DUEL.ok++;
    const now = Date.now(); if (now - vsLast < 700) return; vsLast = now;
    vsSent = now;
    Rank.call('/api/duel/' + DUEL.code + '/p', { method: 'POST', body: { ok: DUEL.ok, n: DUEL.n } }).then(vsPaint).catch(() => {});
  }
  /* Nút Dừng trong trận = Đầu hàng (người dùng 2026-12-21): thua ngay, bị trừ gấp đôi điểm solo; Hỗn hợp: các vòng còn lại 0 điểm */
  document.addEventListener('click', (e) => { if (DUEL.on && !DUEL.oppFF && e.target.closest('.gm-hud [id$="-stop"]')) DUEL.ff = true; }, true);
  function duelFinish(score) {
    const code = DUEL.code, game = DUEL.game, ok = DUEL.ok, n = DUEL.n, round = DUEL.round, ff = !!DUEL.ff && !DUEL.oppFF, M = DUEL.mix, stop = ff || DUEL.oppFF;
    DUEL.ff = false; DUEL.oppFF = false; if (ff) score = 0;
    duelOff(); vsStop();
    Rank.call('/api/duel/' + code + '/p', { method: 'POST', body: { ok, n } }).catch(() => {});
    let p = Rank.duelScore(code, score, round, ff);
    if (stop && M && round != null) p = p.then(async (v) => { for (let i = round + 1; i < M.list.length; i++) v = await Rank.call('/api/duel/' + code + '/score', { method: 'POST', body: { score: 0, round: i } }).catch(() => v); return v; });
    DUEL.done = { code, game, round, score, p };
    if (round == null || stop) DUEL.mix = null;
  }
  app.addEventListener('click', (e) => { if (e.target.closest('[data-solo]')) RK.g = 'solo'; });
  function duelQuit(show) {
    const code = DUEL.code;
    DUEL.ff = true; duelFinish(0); const p0 = DUEL.done.p; DUEL.done = null;
    if (show !== false) p0.catch(() => {}).then(() => { location.hash = '#/duel/' + code; }); // xem kết quả trận trong phòng
  }
  /* Hai mặt trời trên một đường chân trời (2.0): trái là mình, phải là đối thủ. y 0–1 = độ cao: chưa vào phòng nằm dưới đường chân trời,
     vào phòng thì ló lên, sẵn sàng thì lên cao; đếm ngược thì hai mặt trời nhập làm một; hết trận người thắng ở cao. */
  const duo = ({ a, b, cls, mid }) => `<div class="duo ${cls || ''}">${[['a', a], ['b', b]].map(([k, x]) => `<i class="duo-s ${k}" style="--y:${x.y}"></i>`).join('')}<i class="duo-g"></i>
    ${[['a', a], ['b', b]].map(([k, x]) => `<div class="duo-n ${k}"><b>${esc(x.name)}</b><span>${x.sub}</span></div>`).join('')}<div class="duo-c">${mid || ''}</div></div>`;
  function duoSet(el, { a, b, cls, mid }) { // đổi tại chỗ để mặt trời chuyển động liền mạch
    el.className = 'duo ' + (cls || '');
    [['a', a], ['b', b]].forEach(([k, x]) => { $('.duo-s.' + k, el).style.setProperty('--y', x.y); const n = $('.duo-n.' + k, el); n.innerHTML = `<b>${esc(x.name)}</b><span>${x.sub}</span>`; });
    if (mid != null) $('.duo-c', el).innerHTML = mid;
  }
  function duelResult(d) {
    const box = $('#gm-vsres');
    const draw = (v) => {
      if (!$('#gm-vsres')) return true;
      const me = v.role === 'a' ? v.a : v.b, op = v.role === 'a' ? v.b : v.a, low = VS_LOW[v.game];
      const sc = (x) => (x == null ? '…' : v.mix ? x + ' vòng' : low ? (x ? fmtT(x) : 'chưa xong') : x);
      const quit = v.ff && v.role, win = quit ? v.ff !== v.role : v.done && v.winner === v.role, lose = quit ? v.ff === v.role : v.done && v.winner !== 'draw' && !win;
      const head = quit ? (win ? 'Đối thủ đầu hàng, bạn thắng!' : 'Bạn đã đầu hàng') : v.done ? (win ? 'Bạn thắng!' : lose ? 'Bạn thua' : 'Hòa!') : 'Đối thủ đang chơi…';
      const de = v.elo && v.role ? v.elo[v.role] : null, f = (x, g) => (x == null ? '…' : VS_LOW[g] ? (x ? fmtT(x) : '–') : x);
      const mix = v.mix ? `<div class="gm-mixr">${v.mix.list.map((g, k) => { const m1 = (v.role === 'a' ? v.mix.a : v.mix.b)[k], h1 = (v.role === 'a' ? v.mix.b : v.mix.a)[k];
        const up = m1 != null && h1 != null && m1 !== h1 && (VS_LOW[g] ? (m1 && (!h1 || m1 < h1) ? 'l' : 'r') : m1 > h1 ? 'l' : 'r');
        return `<div class="${up || ''}"><b>${f(m1, g)}</b><span>${k + 1}. ${esc(VS_GAMES[g])}</span><b>${f(h1, g)}</b></div>`; }).join('')}</div>` : '';
      const html = `<div class="gm-vshead ${win ? 'win' : lose ? 'lose' : ''}">${head}</div>
        ${duo({ a: { name: me ? me.name : 'Bạn', sub: quit && lose && me && me.score == null ? '–' : sc(me && me.score), y: win ? 1 : lose ? .1 : .6 }, b: { name: op ? op.name : 'Đối thủ', sub: op && op.played ? sc(op.score) : `đúng ${v.role === 'a' ? v.live.b.ok : v.live.a.ok} câu<small></small>`, y: lose ? 1 : win ? .1 : .6 }, cls: 'end' })}
        ${mix}${v.ff === v.role && !v.done ? '<p class="note">Điểm solo được tính khi đối thủ chơi xong.</p>' : ''}
        ${de != null ? `<p class="gm-elo ${de >= 0 ? 'up' : 'down'}">${de ? `${de > 0 ? '+' : '−'}${Math.abs(de)} điểm solo` : 'Điểm solo giữ nguyên'}${de && v.ff === v.role ? ' (gấp đôi vì đầu hàng)' : ''}</p>` : ''}
        <div class="pg-two"><a class="btn" href="#/duel">Phòng đấu</a><a class="btn" href="#/rank" data-solo>Bảng solo</a></div>`;
      if (box._h !== html) { box._h = html; box.innerHTML = html; }   // hỏi lại 2 giây một lần: chỉ vẽ lại khi có gì mới
      if (v.done && v.winner === v.role) sfx('win');
      return v.done;
    };
    d.p.then((v) => {
      if (draw(v)) return;
      const t = setInterval(() => {
        if (!$('#gm-vsres')) { clearInterval(t); return; }
        Rank.call('/api/duel/' + d.code).then((x) => { if (draw(x)) clearInterval(t); }).catch(() => {});
      }, 2000);
    }).catch((e) => { box.innerHTML = `<p class="note">Không nộp được điểm trận đấu: ${esc(e.message)}.</p>`; });
  }
  function optText(game, opts) {
    const L = { lv: (v) => (/^\d$/.test(v) ? (game === 'nums' ? ({ 1: 'Dễ', 2: 'Vừa', 3: 'Khó', 4: 'Rất khó' }[v]) : TOC[v]) : v === 'all' ? 'Tất cả' : v),
      kind: (v) => (game === 'nums' ? NUM_KIND[v] : OPP_KIND[v]) || v, mode: (v) => (game === 'parts' ? PMODE[v] : { hz: 'Nghe tìm chữ', nv: 'Nghe tìm nghĩa' }[v]) || v,
      life: (v) => ({ 1: '5 mạng', 2: '3 mạng', 3: '1 mạng' }[v] || ''), rounds: (v) => v + ' vòng' };
    if (game === 'mix') return L.rounds(opts.rounds || 3) + ' · 1 mạng · cấp cao nhất · không pinyin, không nghĩa';
    return Object.entries(opts || {}).map(([k, v]) => (L[k] ? L[k](String(v)) : '')).filter(Boolean).join(' · ');
  }
  let lobbyT = 0;
  function viewDuel(code) {
    clearInterval(lobbyT); lobbyT = 0;
    if (!Rank.on()) { app.innerHTML = `${back('#/', 'Trò chơi')}<div class="card"><p class="note">Đấu trực tiếp cần máy chủ xếp hạng.</p></div>`; return; }
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 6) { duelHome(); return; }
    app.innerHTML = `${back('#/duel', 'Phòng đấu')}<div class="pg pg-room"><h1>Phòng ${esc(code)}</h1><p class="gm-desc" id="lb-what">Đang vào phòng…</p>
      <div id="lb-duo">${duo({ a: { name: Rank.me().name, sub: '', y: 0 }, b: { name: '', sub: '', y: 0 } })}</div><div class="pg-act" id="lb-box"></div></div>`;
    let off = 0, joined = false, started = false;
    const paint = (d) => {
      const box = $('#lb-box'); if (!box) { clearInterval(lobbyT); return; }
      off = d.now - Date.now();
      const me = d.role, A = d.a, B = d.b;
      const P = (x, r, none) => (x ? { name: x.name, sub: r ? 'Sẵn sàng' : 'Chưa sẵn sàng', y: r ? 1 : .45 } : { name: none, sub: 'Đang chờ vào phòng', y: 0 });
      const left = me === 'b' ? P(B, d.live.rb) : me ? P(A, d.live.ra) : { name: Rank.me().name, sub: 'Chưa vào phòng', y: 0 }, right = me === 'a' ? P(B, d.live.rb, 'Đối thủ') : P(A, d.live.ra);
      const meet = !!d.live.start, what = $('#lb-what'), D = $('#lb-duo .duo'); if (what) what.innerHTML = `<b>${esc(VS_GAMES[d.game] || d.game)}</b> · ${esc(optText(d.game, d.opts))}`;
      if (d.done || (me && (me === 'a' ? A.played : B && B.played))) { clearInterval(lobbyT); DUEL.done = null; const du = $('#lb-duo'); if (du) du.remove(); box.innerHTML = '<div class="gm-vsres" id="gm-vsres"></div>'; DUEL.done = null; duelResult({ code, p: Promise.resolve(d) }); return; }
      if (d.expired) { box.innerHTML = '<p class="note">Phòng đã hết hạn 24 giờ.</p><a class="btn primary" href="#/duel">Tạo phòng mới</a>'; clearInterval(lobbyT); return; }
      if (!me && B) { box.innerHTML = '<p class="note">Phòng này đã đủ hai người.</p>'; clearInterval(lobbyT); return; }
      const st = d.live.start;
      if (D) duoSet(D, { a: left, b: right, cls: meet ? 'meet' : '', mid: meet ? (D._m || (D._m = '<div class="gm-count" id="lb-count"></div>')) : '' });
      box.innerHTML = `${st ? '' : !me ? '<button class="btn primary gm-go" id="lb-join">Vào đấu</button>'
          : (me === 'a' ? d.live.ra : d.live.rb) ? '<p class="note">Chờ đối thủ bấm Sẵn sàng…</p>' : '<button class="btn primary gm-go" id="lb-ready">Sẵn sàng</button>'}
        ${me === 'a' && !B ? `<div class="pg-inv"><p class="note">Gửi mã hoặc link này cho bạn bè</p><b class="pg-code">${esc(code)}</b><div class="pg-two"><button class="btn" id="lb-copy">Chép link</button>${navigator.share ? '<button class="btn" id="lb-share">Gửi link</button>' : ''}</div></div>` : ''}`;
      const j = $('#lb-join'); if (j) j.addEventListener('click', () => { j.disabled = true; Rank.ready().then(() => Rank.call('/api/duel/' + code + '/join', { method: 'POST' })).then((x) => { joined = true; paint(x); }).catch((e) => { j.disabled = false; box.insertAdjacentHTML('beforeend', `<p class="note">${esc(e.message)}</p>`); }); });
      const r = $('#lb-ready'); if (r) r.addEventListener('click', () => { r.disabled = true; sfx('tap'); Rank.call('/api/duel/' + code + '/ready', { method: 'POST' }).then(paint).catch(() => { r.disabled = false; }); });
      const c = $('#lb-copy'); if (c) c.addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(vsUrl(code)) : Promise.reject()).then(() => { c.textContent = 'Đã chép link'; }, () => { c.textContent = vsUrl(code); }); });
      const sh = $('#lb-share'); if (sh) sh.addEventListener('click', () => navigator.share({ title: 'Đấu tiếng Trung', url: vsUrl(code) }).catch(() => {}));
      if (st && me && !started) {
        started = true; clearInterval(lobbyT);
        const tick = () => {
          const left = st - (Date.now() + off), el = $('#lb-count');
          if (!el) return;
          if (left > 0) { el.textContent = Math.ceil(left / 1000); sfx('tap'); setTimeout(tick, Math.min(1000, left % 1000 || 1000)); return; }
          if (d.game === 'mix') { DUEL.mix = { code, seed: d.seed, opts: d.opts, vs: d, list: mixList(d.seed, +d.opts.rounds || 3) }; DUEL.ok = 0; DUEL.n = 0; startMixRound(0); return; }
          DUEL.mix = null;
          DUEL.pend = { code, game: d.game, seed: d.seed, opts: d.opts, vs: d };
          const G2 = (G[d.game] = G[d.game] || {});
          Object.entries(d.opts || {}).forEach(([k, v]) => { G2[k] = /^\d+$/.test(v) ? +v : v; });
          location.hash = '#/' + d.game;
        };
        tick();
      }
    };
    const load = () => Rank.ready().then(() => Rank.call('/api/duel/' + code)).then(paint).catch((e) => { const b = $('#lb-box'); if (b) b.innerHTML = `<p class="note">${esc(e.message)}</p>`; clearInterval(lobbyT); });
    load(); lobbyT = setInterval(() => { if (!$('#lb-box')) { clearInterval(lobbyT); return; } if (!started) load(); }, 1500);
    void joined;
  }
  function duelHome() {
    const nm = Rank.me().name;
    app.innerHTML = `${back('#/', 'Trò chơi')}<div class="pg pg-duel">
      <section class="pg-hero">${duo({ a: { name: nm, sub: '', y: .8 }, b: { name: 'Bạn bè', sub: '', y: .8 } })}
        <h1>Đấu trực tiếp</h1><p class="gm-desc">Hai người chơi cùng một bộ câu, cùng lúc.</p>
        <div class="pg-join"><input id="dh-in" maxlength="6" placeholder="Mã phòng 6 ký tự" aria-label="Mã phòng 6 ký tự" autocomplete="off" autocapitalize="characters"><button class="btn primary" id="dh-go">Vào phòng</button></div></section>
      <section class="card pg-card"><h2>Hỗn hợp</h2>
        <p class="note">Mỗi vòng một trò bốc ngẫu nhiên, ai thắng nhiều vòng hơn thì thắng trận. Mỗi vòng 1 mạng, cấp cao nhất, không pinyin, không nghĩa tiếng Việt.</p>
        <div class="gm-picks" data-mx="rounds">${[['3', '3 vòng'], ['5', '5 vòng']].map(([v, l]) => `<button class="gm-pick${v === '3' ? ' on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>
        <button class="btn primary gm-go" id="mx-go">Tạo phòng Hỗn hợp</button></section>
      <section class="card pg-card"><h2>Đấu một trò</h2><p class="note">Chọn trò và cấp, rồi bấm Đấu với bạn.</p>
        <div class="pg-games">${Object.entries(GL).map(([id, zh]) => `<a href="#/${id}"><span class="zh no-tone">${zh}</span><small>${esc(VS_GAMES[id])}</small></a>`).join('')}</div></section>
      <section class="card pg-card" id="dh-list"><p class="note">Đang tải trận gần đây…</p></section></div>`;
    const go = () => { const v = $('#dh-in').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (v.length === 6) location.hash = '#/duel/' + v; };
    $('#dh-go').addEventListener('click', go);
    $$('[data-mx]').forEach((box) => box.addEventListener('click', (e) => { const b = e.target.closest('.gm-pick'); if (!b) return; sfx('tap'); $$('.gm-pick', box).forEach((x) => x.classList.toggle('on', x === b)); }));
    $('#mx-go').addEventListener('click', (e) => {
      const opts = {}; $$('[data-mx]').forEach((box) => { opts[box.dataset.mx] = +$('.gm-pick.on', box).dataset.v; });
      e.target.disabled = true; e.target.textContent = 'Đang tạo phòng…';
      Rank.ready().then(() => Rank.call('/api/duel', { method: 'POST', body: { game: 'mix', opts } })).then((j) => { location.hash = '#/duel/' + j.code; })
        .catch((er) => { e.target.disabled = false; e.target.textContent = 'Tạo phòng Hỗn hợp'; e.target.insertAdjacentHTML('afterend', `<p class="note">${esc(er.message)}</p>`); });
    });
    $('#dh-in').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    Rank.ready().then(() => Rank.call('/api/duels')).then((j) => {
      const box = $('#dh-list'); if (!box) return;
      const res = (v) => (v.done ? (v.winner === 'draw' ? 'Hòa' : v.winner === v.role ? 'Thắng' : 'Thua') : v.expired ? 'Hết hạn' : 'Đang chờ');
      box.innerHTML = `<h2>Trận gần đây</h2><div class="pg-rec"><span><b>${j.rec.win}</b> thắng</span><span><b>${j.rec.lose}</b> thua</span><span><b>${j.rec.draw}</b> hòa</span></div>`
        + (j.list.length ? j.list.map((v) => { const op = v.role === 'a' ? v.b : v.a; return `<a class="gm-vsrow gm-vslink" href="#/duel/${v.code}"><span>${esc(op ? op.name : 'Chưa có đối thủ')}<small>${esc(VS_GAMES[v.game] || v.game)}</small></span><b>${res(v)}</b></a>`; }).join('') : '<p class="note">Chưa có trận nào.</p>');
    }).catch((e) => { const b = $('#dh-list'); if (b) b.innerHTML = `<p class="note">${esc(e.message)}</p>`; });
  }
  /* dòng cuối trang chủ: kỷ lục đang đồng bộ hay chỉ lưu trên máy này */
  function footNote() {
    const el = $('#gm-sync'); if (!el) return;
    if (!Sync.on()) { el.innerHTML = SITE.solo ? 'Kỷ lục lưu trên máy này. Đồng bộ giữa các máy sẽ bật khi máy chủ xếp hạng được nối.' : 'Kỷ lục lưu trên máy này. Bật <a href="../#/settings">Đồng bộ ở Cài đặt của web học</a> để dùng chung giữa các máy.'; return; }
    const i = Sync.info, t = i.last ? new Date(i.last) : null;
    el.textContent = i.error ? 'Chưa đồng bộ được: ' + i.error + '.'
      : t ? 'Tiến trình trò chơi đồng bộ giữa các máy, lần cuối lúc ' + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + '.'
        : 'Tiến trình trò chơi đồng bộ giữa các máy, đang đồng bộ…';
  }
  function applySettings() {
    const h = document.documentElement;
    h.dataset.theme = 'dark'; // trang trò chơi luôn dùng bảng màu "Đêm hội đèn lồng" (v4.1.0)
    h.classList.toggle('no-pinyin', !G.pinyin || h.classList.contains('duel-mix'));
    h.classList.toggle('tones', !!SET.tones);
    $('#btn-pinyin').setAttribute('aria-pressed', String(!!G.pinyin));
    $('#btn-sound').setAttribute('aria-pressed', String(G.sound !== false));
    $('#btn-music').setAttribute('aria-pressed', String(G.music !== false));
    $('#btn-clock').setAttribute('aria-pressed', String(G.clock !== false));
    h.classList.toggle('no-now', G.clock === false);
  }
  /* Ngày tháng năm + đồng hồ giữa thanh trên (người dùng 2026-12-19), chỉ bản máy tính, nút 時 bật/tắt (G.clock).
     Viết bằng tiếng Trung kiểu Đài Loan (người dùng 2026-12-22): dòng trên 2026年12月22日, dòng dưới 週二 下午 05:54:10; ngày trên, giờ dưới, cùng cỡ chữ, dài bằng nhau. */
  const ZHOU = ['日', '一', '二', '三', '四', '五', '六'];
  const p2 = (x) => String(x).padStart(2, '0');
  function tickNow() {
    const el = $('#gm-now'); if (!el) return;
    const d = new Date(), h = d.getHours();
    el.dateTime = d.toISOString();
    // ngày là chữ thường, số giờ cuộn (v5.7.2): dựng một lần, sau đó chỉ cập nhật chữ số đổi
    if (!el.firstChild) el.innerHTML = '<span lang="zh-Hant"></span><b lang="zh-Hant"></b>';
    const day = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    if (el.firstChild.textContent !== day) el.firstChild.innerHTML = [...day].map((c) => `<i>${c}</i>`).join('');   // từng chữ một ô để giãn đều
    Flip.set(el.lastChild, `週${ZHOU[d.getDay()]} ${h < 12 ? '上午' : '下午'} ${p2(h % 12 || 12)}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`);
  }
  tickNow(); setInterval(tickNow, 1000);
  $('#btn-clock').addEventListener('click', () => { G.clock = G.clock === false; saveG(); applySettings(); });
  $('#btn-pinyin').addEventListener('click', () => { G.pinyin = !G.pinyin; saveG(); applySettings(); });
  $('#btn-music').addEventListener('click', () => { G.music = G.music === false; saveG(); applySettings(); if (G.music && lastSong) Music.play(lastSong); else Music.stop(); });
  $('#btn-sound').addEventListener('click', () => { G.sound = G.sound === false; saveG(); applySettings(); if (G.sound) sfx('ok'); });

  /* ---------- ký hiệu (cùng nét với bộ ký hiệu của web học) ---------- */
  const ICONS = {
    vol: '<path d="M3.5 10.2c0-.7.5-1.2 1.2-1.2H7l4.1-3.5c.6-.5 1.6-.1 1.6.7v11.6c0 .8-1 1.2-1.6.7L7 15H4.7c-.7 0-1.2-.5-1.2-1.2z"/><path d="M16 9.3a3.8 3.8 0 0 1 0 5.4M18.7 6.7a7.6 7.6 0 0 1 0 10.6"/>',
    back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>'
  };
  const ic = (n) => `<svg class="ic ic-${n}" viewBox="0 0 24 24" aria-hidden="true"><g class="f">${ICONS[n]}</g></svg>`;
  /* Thanh trên khi chơi (v4.5.0): mọi trò cùng 3 ô (tiến độ · điểm/đúng · chuỗi/sai/giờ) + nút Dừng. slot = [nhãn, html giá trị, id, class] */
  // Sân chơi chung: khung + nền cảnh riêng (scenes.css). Nút điều khiển đặt sau sân, ngoài khung.
  const arena = (sc, inner, cls = '') => `<div class="gm-arena sc-${sc}${cls ? ' ' + cls : ''}"><div class="ga-in">${inner}</div></div>`;
  // đưa thẻ giải thích vào tầm nhìn trong sân (sân cuộn, nút điều khiển đứng yên bên dưới)
  const showIn = (el) => { if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60); };
  const hudBar = (stop, slots) => `<div class="gm-hud">${slots.map(([l, v, id, cls]) => `<span class="gm-slot${cls ? ' ' + cls : ''}"${id ? ` id="${id}"` : ''}><small>${l}</small><span class="gm-val">${v}</span></span>`).join('')}<button class="btn small" id="${stop}">Dừng</button></div>`;
  /* Số trên thanh HUD (Câu, Điểm, Chuỗi…) chạy tăng dần và trồi lên khi tăng (người dùng 2026-12-19).
     Theo dõi mọi thay đổi trong #app; giá trị cũ nhớ theo trò (hash) + vị trí ô. Giảm (ván mới) thì đặt thẳng. */
  const hudLast = {};
  function hudRoll() {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('.gm-hud .gm-slot').forEach((sl, i) => {
      const b = sl.querySelector('b'); if (!b || b.dataset.rolling) return;
      const v = parseInt(b.textContent, 10); if (isNaN(v) || String(v) !== b.textContent.trim()) return;
      const key = location.hash + '|' + i, old = hudLast[key];
      hudLast[key] = v;
      if (old === undefined || v <= old || still) return;
      b.dataset.rolling = '1';
      const t0 = performance.now(), dur = Math.min(900, 320 + (v - old) * 30);
      b.classList.remove('roll'); void b.offsetWidth; b.classList.add('roll');
      const step = (t) => {
        if (!b.isConnected) return;
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        b.textContent = String(Math.round(old + (v - old) * e));
        if (k < 1) requestAnimationFrame(step); else delete b.dataset.rolling;
      };
      b.textContent = String(old); requestAnimationFrame(step);
    });
  }
  new MutationObserver(hudRoll).observe(app, { childList: true, subtree: true, characterData: true });
  const sayBtn = (text) => `<button class="say" data-say="${esc(text)}" aria-label="Nghe">${ic('vol')}</button>`;
  /* Âm thanh ngắn tự tạo bằng WebAudio (không tải file): đúng, sai, bấm, gạch đáp, hoàn thành. Tắt/bật bằng nút 音. */
  let actx = null;
  /* Tiếng và bộ nhạc cụ của bản 2.0 nằm ở games/audio.js; ở đây chỉ còn bật/tắt và bản nhạc từng trò. */
  function sfx(kind) {
    if (SITE.solo) Motion.beat(kind);
    if (G.sound === false) return;
    try { actx = Sound.ctx(); Sound.fx(kind); } catch (e) { /* máy không có âm thanh: bỏ qua */ }
  }
  /* Nhạc nền: mỗi trò một giai điệu đàn tranh ngũ cung Rê (D E F# A B) và nhịp riêng, tự tạo bằng WebAudio (không tải file, không bản quyền).
     lead = giai điệu, kick = trò cần nhanh tay (có trống, mạch đập); hòa âm và lớp nhạc nằm ở Music.tick.
     Bộ đếm 16 nốt/ô nhịp, lên lịch trước 0,4 giây. Tắt/bật bằng nút 樂; tạm dừng khi rời trang. */
  const P = [50, 52, 54, 57, 59, 62, 64, 66, 69, 71, 74, 76, 78, 81]; // bậc ngũ cung, số MIDI
  const _ = -1;
  // tên bài và mọi bản phối đã làm: Thư viện nhạc (project-files/thu-vien-nhac)
  const SONGS = {
    // 明天 Ngày mai: Sảnh chính
    lobby: { bpm: 66,
      lead: [[9, _, _, _, _, _, 7, _, _, _, _, _, _, _, _, _, 5, _, _, _, 7, _, _, _, _, _, _, _, _, _, _, _],
        [10, _, _, _, _, _, 12, _, _, _, 9, _, _, _, _, _, 7, _, _, _, _, _, _, _, _, _, 5, _, _, _, _, _]] },
    // 春雨 Mưa xuân: Bắt thanh điệu
    tones: { bpm: 124, kick: true,
      lead: [[7, _, 9, _, 10, 9, 7, _, 5, _, 7, _, 9, _, _, _, 7, _, 9, _, 10, _, 12, _, 11, 10, 9, _, 7, _, _, _],
        [9, _, 10, 12, _, 10, 9, _, 7, _, 9, _, 7, 5, _, _, 5, _, 7, _, 9, _, 10, _, 9, 7, 5, _, 7, _, _, _]] },
    // 砌牆 Xây tường: Xếp câu
    order: { bpm: 84,
      lead: [[5, _, 7, _, 9, _, _, _, 10, _, 9, _, 7, _, _, _, 6, _, 7, _, 5, _, _, _, 3, _, 5, _, _, _, _, _],
        [7, _, 9, _, 10, _, 12, _, 10, _, _, _, 9, _, 7, _, 5, _, 7, _, 6, _, 5, _, 3, _, _, _, 5, _, _, _]] },
    // 翻牌 Lật bài: Lật cặp
    pairs: { bpm: 104, kick: true,
      lead: [[5, 7, _, 9, _, 7, 5, _, 9, _, 10, _, 9, 7, _, _, 7, 9, _, 10, _, 12, 10, _, 9, _, 7, _, 5, _, _, _],
        [10, _, 9, _, 7, 9, _, 7, 5, _, 4, _, 5, _, _, _, 7, _, 9, 10, _, 9, 7, _, 5, _, 7, _, 5, _, _, _]] },
    // 木匠 Thợ mộc: Ghép bộ thủ và Học bộ thủ
    parts: { bpm: 76,
      lead: [[9, _, _, _, 7, _, _, _, 5, _, 7, _, _, _, _, _, 10, _, _, _, 9, _, 7, _, 9, _, _, _, _, _, _, _],
        [12, _, _, _, 10, _, 9, _, 7, _, _, _, 9, _, _, _, 7, _, 5, _, _, _, 4, _, 5, _, _, _, _, _, _, _]] },
    // 靜夜 Đêm yên: Nghe chọn chữ
    listen: { bpm: 70,
      lead: [[7, _, _, _, _, _, 9, _, _, _, _, _, _, _, _, _, 5, _, _, _, _, _, 4, _, _, _, _, _, _, _, _, _],
        [9, _, _, _, _, _, 10, _, _, _, 9, _, _, _, _, _, 7, _, _, _, _, _, _, _, 5, _, _, _, _, _, _, _]] },
    // 夜市 Chợ đêm: Lượng từ
    measure: { bpm: 112, kick: true,
      lead: [[5, _, 7, _, 9, _, 7, 5, _, _, 9, _, 10, _, 9, _, 7, _, 9, _, 12, _, 10, 9, _, _, 7, _, 5, _, _, _],
        [9, _, 10, _, 12, _, 10, 9, _, _, 7, _, 9, _, 7, _, 5, _, 4, _, 5, _, 7, 9, _, _, 7, _, 5, _, _, _]] },
    // 河燈 Hoa đăng trên sông: Nối chữ
    chain: { bpm: 132, kick: true,
      lead: [[7, -1, 9, -1, 11, 9, 7, -1, 4, -1, 7, -1, 9, -1, -1, -1, 7, -1, 9, -1, 11, -1, 12, 11, 9, -1, 7, -1, 4, -1, -1, -1]] },
    // 電台 Đài phát thanh: Nghe hội thoại
    conv: { bpm: 68,
      lead: [[4, -1, -1, -1, -1, -1, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, -1, -1, -1, -1, -1, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1],
        [11, -1, -1, -1, -1, -1, 9, -1, -1, -1, 7, -1, -1, -1, -1, -1, 4, -1, -1, -1, -1, -1, -1, -1, 2, -1, -1, -1, -1, -1, -1, -1]] },
    // 月台 Sân ga: Nghe số, giá, giờ
    nums: { bpm: 104, kick: true,
      lead: [[4, -1, 4, -1, 7, -1, -1, -1, 5, -1, 5, -1, 9, -1, -1, -1, 4, -1, 7, -1, 9, -1, 7, -1, 5, -1, 4, -1, 2, -1, -1, -1]] },
    // 日月 Mặt trời và mặt trăng: Trái nghĩa, đồng nghĩa
    opp: { bpm: 90,
      lead: [[9, -1, -1, 7, -1, -1, 4, -1, 2, -1, -1, 4, -1, -1, 7, -1, 9, -1, -1, 11, -1, -1, 9, -1, 7, -1, -1, -1, -1, -1, -1, -1]] },
    // 黑板 Bảng đen: Điền từ
    fill: { bpm: 96,
      lead: [[7, _, _, 9, _, _, 10, _, 9, _, 7, _, _, _, _, _, 5, _, _, 7, _, _, 9, _, 7, _, 5, _, _, _, _, _],
        [10, _, _, 12, _, _, 10, _, 9, _, _, _, 7, _, _, _, 9, _, 7, _, 5, _, 4, _, 5, _, _, _, _, _, _, _]] },
    // 台北早晨 Buổi sáng Đài Bắc: Giao tiếp
    taipei: { bpm: 90, kick: true,
      lead: [[_, _, 9, _, _, 7, _, _, 8, _, _, _, 7, _, 5, _, _, _, 7, _, _, 9, _, 10, 9, _, _, _, _, _, _, _],
        [_, _, 10, _, _, 9, _, 7, _, _, 9, _, 7, _, _, _, _, _, 5, _, 7, _, 8, _, 7, _, _, _, _, _, _, _]] }
  };
  ['listen', 'nums', 'taipei', 'tones', 'conv'].forEach((k) => { SONGS[k].quiet = true; });
  /* Hòa âm "phía trước" (người dùng 2026-12-22 "cảm giác tương lai tươi sáng đang chờ phía trước"): Rê trưởng, tám ô nhịp, bè trầm bước lên G–A–B–D,
     nốt cao nhất của dải âm cũng đi lên từng bậc rồi mở ra ở chủ âm. Chỉ dùng nốt ngũ cung nên giai điệu đàn tranh trò nào cũng hợp. */
  const CINE = [[31, 55, 59, 62], [33, 57, 59, 64], [35, 59, 62, 66], [38, 57, 66, 69], [31, 59, 66, 69], [33, 64, 69, 71], [38, 62, 69, 74], [38, 62, 66, 69]]; // nốt trầm + ba nốt dải âm (số MIDI)
  const Music = (() => {
    /* Lên lịch trước 0,4 giây: máy bận vẽ thì nhạc vẫn đủ nốt. Trễ hơn thế thì bỏ qua đoạn đã lỡ, không dồn nốt cũ ra một lúc. */
    const AHEAD = .4, late = () => { if (nextT < actx.currentTime) nextT = actx.currentTime + .05; };
    let song = null, timer = 0, step = 0, nextT = 0, loop = 0, bus = null, vol = .9;
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    function ctx() { actx = Sound.ctx(); return actx; }
    /* 決戰 Quyết chiến, bản Bình minh (2.0): trận Hỗn hợp (người dùng 2026-12-21 "gay cấn, hồi hộp tăng dần khi sắp hết, kiểu dàn nhạc hùng tráng"
       + 2026-12-22 "tương lai, điện ảnh"). Si thứ rồi mở ra Rê trưởng, tám ô nhịp: Bm–G–D–A rồi Bm–D–Em–G, giai điệu câu sau lên cao dần. Cùng bộ nhạc cụ với
       các bài khác (Sound.play), thêm dây móc đơn và kèn. tension 0→1 (mất mạng, sắp hết giờ, thời gian chơi) làm nhanh hơn, dày trống hơn, dây sáng hơn. */
    let tension = 0, t0 = 0;
    const EPIC = [[35, 59, 62, 66], [31, 59, 62, 67], [38, 57, 62, 66], [33, 57, 61, 64], [35, 59, 62, 66], [38, 62, 66, 69], [40, 59, 64, 67], [31, 62, 67, 71]]; // nốt trầm + ba nốt hợp âm (số MIDI)
    const EPIC_LEAD = [[71, _, _, 74, _, _, 78, _, 76, _, _, _, 74, _, _, _], [74, _, _, 71, _, _, 74, _, 78, _, _, _, _, _, _, _], [78, _, _, 81, _, _, 83, _, 81, _, _, _, 78, _, _, _], [76, _, _, _, 73, _, _, _, 76, _, _, _, _, _, _, _],
      [78, _, _, 76, _, _, 74, _, 78, _, _, _, 71, _, _, _], [74, _, _, 78, _, _, 81, _, 86, _, _, _, 81, _, _, _], [83, _, _, 79, _, _, 76, _, 79, _, _, _, 83, _, _, _], [83, _, _, _, 86, _, _, _, 90, _, _, _, _, _, _, _]];
    function saw(f, t, dur, vol, cut) {
      const o = actx.createOscillator(), o2 = actx.createOscillator(), fl = actx.createBiquadFilter(), g = actx.createGain();
      o.type = o2.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o2.frequency.setValueAtTime(f * 1.006, t);
      fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t); fl.Q.value = 0.7;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.04, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(fl); o2.connect(fl); fl.connect(g).connect(bus); o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    function epicTick() {
      tension = Math.max(tension, Math.min(0.5, (actx.currentTime - t0) / 360)); // tự dâng dần theo thời gian
      const T = tension, sp = 60 / (96 + T * 40) / 4, I = Sound.play;
      while (nextT < actx.currentTime + AHEAD) {
        const i = step % 16, bar = (step / 16) | 0, ch = EPIC[bar % 8], up = ch.slice(1), rise = bar % 8 >= 4;
        if (i === 0) {
          I.drone(hz(ch[0]), nextT, sp * 17, .19, bus);
          I.pad(up.map((n) => hz(n)), nextT, sp * 18, .024, bus, 1100 + T * 1700 + (rise ? 500 : 0));
          if (bar % 4 === 0) I.boom(nextT, .26 + T * .12, bus);
          if (rise && bar % 2 === 0) I.choir(up.map((n) => hz(n)), nextT, sp * 32, .018 + T * .012, bus);
          if (bar % 8 === 7) I.rise(nextT, sp * 16, .04 + T * .03, bus);
          // kèn: nhấn đầu mỗi hai ô nhịp, căng thì mọi ô
          if (bar % 2 === 0 || T > .5) up.forEach((n) => saw(hz(n - 12), nextT, sp * (T > .5 ? 6 : 10), .026 + T * .012, 700 + T * 1300));
        }
        // dây: móc đơn chạy theo hợp âm; căng thì thêm lớp móc kép cao hơn một quãng tám
        if (i % 2 === 0) saw(hz(up[[0, 1, 2, 1, 0, 2, 1, 2][i / 2]]), nextT, sp * 1.7, .03 + T * .012, 1200 + T * 2600);
        if (T > .4 && i % 2 === 1) saw(hz(up[(i >> 1) % 3] + 12), nextT, sp * .9, .014 + T * .012, 2400 + T * 1800);
        if (T > .2 && i % 4 === 2) I.pulse(hz(up[(i >> 2) % 3]), nextT, sp * 2, .04 + T * .03, bus, 700 + T * 1500);
        const pat = T < .3 ? [0, 8, 11] : T < .6 ? [0, 3, 6, 8, 12] : T < .85 ? [0, 3, 6, 8, 11, 12, 14] : [0, 2, 3, 4, 6, 8, 10, 11, 12, 13, 14, 15];
        if (pat.includes(i)) I.taiko(nextT, i === 0 ? .36 : .17 + T * .1, bus);
        // đàn tranh giữ giai điệu chính, vào từ ô nhịp thứ chín, chơi 12 ô nghỉ 4 ô
        const lead = EPIC_LEAD[bar % 8][i];
        if (bar >= 8 && (bar >> 2) % 4 !== 1 && lead >= 0) I.zither(hz(lead), nextT, 1.6, .19 + T * .05, bus, i % 8 < 4 ? -.3 : .3);
        nextT += sp; step++;
      }
    }
    function tick() {
      late();
      if (song && song.epic) { epicTick(); return; }
      /* Nhạc phim (người dùng 2026-12-22 "tương lai, điện ảnh mà vẫn phù hợp với học tiếng Trung"), mỗi ô nhịp một hợp âm CINE. Lớp nhạc vào dần: nền trầm → dải âm rộng → mạch đập → đàn tranh.
         Trò phải nghe (quiet) không có giai điệu, để tai chỉ theo tiếng Trung. Mất mạng, sắp hết giờ (tension) thì mạch dày và sáng hơn. */
      const sp = 60 / song.bpm / 4, I = Sound.play, T = tension; // sp = một nốt móc kép
      while (nextT < actx.currentTime + AHEAD) {
        const i = step % 32, b16 = step % 16, bar = (step / 16) | 0, ch = CINE[bar % 8], drive = !!song.kick, open = !song.quiet && bar % 8 >= 4; // open: nửa sau của câu, trời sáng dần
        if (b16 === 0) {
          I.drone(hz(ch[0]), nextT, sp * 17.5, .17, bus);
          I.pad(ch.slice(1).map((n) => hz(n)), nextT, sp * 19, song.quiet ? .02 : .026, bus, (song.quiet ? 800 : open ? 2400 : 1500) + T * 900);
          if (bar % 8 === 6) { I.boom(nextT, drive ? .3 : .16, bus); if (!song.quiet) I.choir(ch.slice(1).map((n) => hz(n)), nextT, sp * 32, .02, bus); }
          // đốm sáng xa: ba tiếng thủy tinh bước lên
          if (!song.quiet && bar % 2) ch.slice(1).forEach((n, k) => I.glass(hz(n + 12), nextT + sp * (6 + k * 2), 2.2, open ? .03 : .018, bus));
          if (bar % 8 === 5) I.rise(nextT, sp * 16, .035, bus);
        }
        if (bar >= 1 && drive) {
          if (i % 2 === 0) I.pulse(hz(ch[1 + [0, 2, 1, 2][(i >> 1) % 4]] - (b16 === 0 ? 12 : 0)), nextT, sp * 1.8, .075 + T * .035, bus, 520 + 380 * Math.sin(step / 40) + T * 1400);
          if ([0, 6, 10].includes(b16) || (T > .6 && b16 === 14)) I.taiko(nextT, b16 ? .16 : .3, bus);
        } else if (bar >= 2 && i % 4 === 0) I.pulse(hz(ch[1 + (i >> 2) % 3]), nextT, sp * 3, .034 + T * .02, bus, 480 + T * 900);
        const lead = song.lead[loop % song.lead.length][i];
        // đàn tranh điểm xuyết: chơi hai câu, nghỉ hai câu, chỉ giữ nốt rơi vào phách
        if (!song.quiet && lead >= 0 && i % 2 === 0 && bar >= 2 && ((bar >> 2) % 2 === 0 || !drive)) I.zither(hz(P[lead]), nextT, 1.5, drive ? .16 : .2, bus, i % 8 < 4 ? -.35 : .35);
        nextT += sp; step++;
        if (step % 32 === 0) loop++;
      }
    }
    return {
      play(name) {
        if (G.music === false || !SONGS[name]) { this.stop(); return; }
        if (song === SONGS[name] && timer) return;
        this.stop();
        try { ctx(); } catch (e) { return; }
        bus = actx.createGain(); vol = name === 'lobby' ? .7 : .9; bus.gain.setValueAtTime(.0001, actx.currentTime); bus.gain.linearRampToValueAtTime(vol, actx.currentTime + 1.2); bus.connect(Sound.music);
        song = SONGS[name]; step = 0; loop = 0; nextT = actx.currentTime + 0.05; tension = 0; t0 = actx.currentTime;
        timer = setInterval(tick, 30); tick();
      },
      stop() {
        clearInterval(timer); timer = 0;
        if (bus) { const b = bus; b.gain.setTargetAtTime(0.0001, actx.currentTime, 0.22); setTimeout(() => b.disconnect(), 1400); bus = null; }
        song = null;
      },
      // nhanh dần theo trò (Bắt thanh điệu: chữ rơi nhanh hơn thì nhạc cũng nhanh hơn)
      tempo(k) { if (song) song.bpm = Math.round(SONGS.tones.base * k); },
      tense(x) { if (song) tension = Math.max(tension, Math.min(1, x)); },
      duck(d) { Sound.focus(d); if (bus) bus.gain.setTargetAtTime(d ? vol * .4 : vol, actx.currentTime, d ? 0.06 : 0.35); }, // nhỏ nhạc khi đang đọc tiếng Trung
      get on() { return !!timer; }
    };
  })();
  SONGS.tones.base = SONGS.tones.bpm;
  SONGS.epic = { epic: true }; // 決戰 Quyết chiến: trận solo Hỗn hợp
  let lastSong = null;
  const music = (name) => { lastSong = name; Music.play(DUEL.on && DUEL.round != null ? 'epic' : name); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) Music.stop(); else if (lastSong) music(lastSong); Sound.rest(document.hidden); });

  const back = (href, label) => `<a class="back" href="${href}">${ic('back')}${esc(label)}</a>`;

  /* ---------- đọc TTS (giọng zh-TW nếu máy có) ---------- */
  let voices = [];
  // Android có giọng tải qua mạng, mạng chập chờn là câu im: giọng nằm sẵn trong máy được chọn trước
  const loadVoices = () => { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; if (/Android/i.test(navigator.userAgent)) voices = [...voices].sort((a, b) => (a.localService === false) - (b.localService === false)); };
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  /* 2.43.2 (người dùng: "giọng đọc im hoặc lúc có lúc không", "nghe rè, giật, bị đục"):
     mỗi câu có số lượt spk, câu cũ báo xong muộn không được đụng vào câu mới; SAY_WAIT mà máy chưa bắt đầu đọc thì gọi lại một lần;
     nowSaying giữ câu đang đọc, không thì Chrome có thể dọn mất, không báo đọc xong và nhạc bị lọc đục mãi. */
  const SAY_WAIT = 2200;
  let spk = 0, nowSaying = null;
  const hush = () => { spk++; nowSaying = null; if (window.speechSynthesis) speechSynthesis.cancel(); Music.duck(false); };
  function speak(text, rate, done) {
    let fin = false, begun = false;
    const end = () => { if (fin) return; fin = true; if (done) done(); };
    if (!window.speechSynthesis) { end(); return; }
    if (done) setTimeout(end, Math.max(2600, text.length * 320 + 900)); // máy không báo onend thì vẫn đi tiếp, câu dài chờ lâu hơn
    const SS = speechSynthesis, me = ++spk, mine = () => me === spk, rt = rate || SET.rate || 0.85;
    if (!voices.length) loadVoices();
    const n = (v) => v.lang.replace('_', '-').toLowerCase();
    const v = voices.find((x) => n(x) === 'zh-tw') || voices.find((x) => n(x).startsWith('zh-hant')) || voices.find((x) => n(x).startsWith('zh')) || null;
    /* Chrome Android hay nuốt mất câu nếu speak() chạy ngay sau cancel(): chỉ cancel khi đang đọc, rồi đọc sau 80 ms. */
    const say = (again) => {
      const busy = SS.speaking || SS.pending, u = new SpeechSynthesisUtterance(text);
      if (busy || again) SS.cancel();
      if (SS.paused) SS.resume();
      u.lang = 'zh-TW'; if (v) u.voice = v; u.rate = rt;
      let gone = false; const over = () => { if (gone) return; gone = true; if (nowSaying === u) { nowSaying = null; Music.duck(false); } end(); };
      u.onstart = () => { begun = true; }; u.onend = u.onerror = over;
      nowSaying = u; Music.duck(true);
      const go = () => { if (mine() && nowSaying === u) SS.speak(u); };
      if (busy || again) setTimeout(go, 80); else go();
      setTimeout(() => { if (mine() && nowSaying === u && !begun) { if (again) over(); else { gone = true; say(true); } } }, SAY_WAIT);
      setTimeout(over, 4500 + text.length * 420 / rt); // máy không báo đọc xong: trả nhạc về như cũ
    };
    say(false);
  }
  app.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });
  /* Người dùng 2026-12-21: ra câu thì đọc "第N題"; xong câu thì đọc chữ/câu đáp án rồi tự sang câu tiếp
     (nút Câu tiếp vẫn bấm sớm được). Hai giọng đọc này tắt theo nút 音; câu hỏi nghe (Nghe chọn chữ, Nghe số) vẫn đọc.
     2.35.0 (người dùng chọn "bớt chờ còn 2 giây"): đúng thì đọc xong đáp án thêm 2 giây là sang câu
     (câu dài đọc lâu thì chỉ nghỉ thêm một nhịp ngắn); sai thì giữ 5 giây để đọc lời giải. */
  const voiceOn = () => G.sound !== false, NEXT_OK = 2000, NEXT_MS = 5000;
  let nxT = 0, nxN = 0, said = Promise.resolve();
  const nxStop = () => { nxN++; clearTimeout(nxT); };
  function sayNo(n, then) {
    nxStop();
    if (voiceOn()) speak(`第${n}題`, 0.95, then && (() => setTimeout(then, 150)));
    else if (then) setTimeout(then, 0);
  }
  // said: xong khi đáp án đọc hết (tắt giọng thì xong ngay)
  const sayAns = (text, rate) => { said = voiceOn() && text ? new Promise((done) => speak(text, rate, done)) : Promise.resolve(); };
  // fast: câu đúng, không có gì phải đọc thêm. wait: việc phải xong trước khi sang câu (viết lại cả chữ).
  function autoNext(sel, go, fast, wait) {
    nxStop();
    if (!go) return;
    const id = nxN, t0 = Date.now(), b = $(sel), nap = (ms) => new Promise((done) => { nxT = setTimeout(done, ms); });
    let more = 12;   // người chơi bấm nghe lại đáp án: chờ đọc hết, tối đa 6 giây
    const turn = () => {
      if (id !== nxN || !b || !b.isConnected) return;
      if (awayAt) { nap(500).then(turn); return; }   // đang khóa máy: chờ mở ra rồi mới sang câu
      if (more-- > 0 && window.speechSynthesis && speechSynthesis.speaking) { nap(500).then(turn); return; }
      b.click();
    };
    const rest = fast ? said.then(() => id === nxN && nap(Math.max(600, Math.min(NEXT_OK, NEXT_MS - (Date.now() - t0))))) : Promise.resolve(wait).then(() => id === nxN && nap(NEXT_MS));
    Promise.all([rest, wait]).then(turn);
  }
  /* Chạm lại đáp án đúng (2.38.0; ForesterX 2026-12-23: "thay vì ấn nút tiếp có thể chỉ cần ấn thêm một lần vào đáp án đúng để tiếp tục"):
     sai hoặc hết giờ thì nút Câu tiếp nhường chỗ cho lời nhắc, chạm đáp án đúng mới đi tiếp, không tự sang câu. Tắt ở trang Tôi (G.retap = false).
     next: nút đi tiếp đã gắn việc, hit: ô đáp án đúng. Trả về false khi đang tắt hoặc trò không có ô đáp án, trò gọi autoNext() như thường. */
  const retapOn = () => G.retap !== false;
  let rtHit = null;   // ô đang chờ chạm lại, phím số cũng chọn được
  function retap(next, hit) {
    const b = $(next), el = $(hit);
    if (!retapOn() || !b || !el) return false;
    nxStop();
    const t0 = Date.now(), acts = b.parentNode;
    acts.classList.add('rt');
    acts.insertAdjacentHTML('beforeend', `<p class="rt-tip" role="status">Chạm lại đáp án đúng để ${b.textContent === 'Xem kết quả' ? 'xem kết quả' : 'đi tiếp'}</p>`);
    el.classList.add('rt-hit'); el.parentNode.classList.add('rt-box'); rtHit = el;
    // ô đúng có thể vừa trượt vào dưới ngón tay: bỏ qua cú chạm đúp của lần chọn sai
    el.addEventListener('click', () => { if (rtHit !== el || Date.now() - t0 < 400) return; rtHit = null; sfx('tap'); b.click(); });
    return true;
  }
  /* Nút Dừng giữa ván (2.35.0): đã trả lời câu nào thì chốt ván như lúc hết mạng, điểm và kỷ lục được giữ.
     Chưa trả lời câu nào thì về màn bắt đầu; đang đấu thì Dừng vẫn là Đầu hàng (startScreen gọi duelQuit). */
  function stopRun(began, finish, view) {
    nxStop(); hush();
    if (began && (!DUEL.on || DUEL.oppFF)) finish(); else view();
  }

  // 一 đổi thanh theo chữ sau: trước thanh 4 (và 個) là yí, trước thanh khác là yì
  const yi = (py) => (/^[^āáǎēéěīíǐōóǒūúǔǖǘǚ]*[àèìòùǜ]/.test(py.normalize('NFC')) || /^ge\b/.test(py) ? 'yí' : 'yì');

  /* ---------- dữ liệu ---------- */
  const DATA = {};
  // địa chỉ có số bản: bản mới tải dữ liệu mới, cùng bản thì lấy ngay từ máy
  const dataUrl = (u) => SITE.base + u + (SITE.ver ? '?v=' + SITE.ver : '');
  // nét chữ cho Ghép chữ: 64 tệp nhỏ chia theo mã chữ, chỉ tải tệp của chữ đang hỏi (NET_V tăng khi đổi dữ liệu nét; choi/sw.js giữ các tệp này qua các bản)
  const NET_V = 1, STK = {}, stkP = {};
  const loadStrokes = (hz) => {
    const k = hz.codePointAt(0) % 64;
    return stkP[k] || (stkP[k] = fetch(`${SITE.base}data/strokes/${k}.json?net=${NET_V}`).then((r) => { if (!r.ok) throw new Error('nét'); return r.json(); }).then((d) => { Object.assign(STK, d); }).catch(() => { stkP[k] = null; }));
  };
  // từ vựng làm đề cho Ghép chữ: mọi từ A1–C2+ có ít nhất một chữ ghép được; BW.of = chữ → các từ có chữ đó, từ dễ trước
  let BW = null, bwP = null;
  const loadBW = () => bwP || (bwP = fetch(dataUrl('data/parts-words.json'), SITE.ver ? {} : { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('parts-words'); return r.json(); }).then((d) => {
    const of = {}, has = new Set(DATA.bj.map((c) => c.hz));
    d.w.map(([hz, py, lv, vi]) => ({ hz, sy: py.split('|').map((x) => x.replace(/[\s'’-]/g, '').toLowerCase()), py: py.replace(/\|/g, ''), lv, vi })).sort((a, b) => a.lv - b.lv)
      .forEach((w) => new Set(w.hz).forEach((ch) => { if (has.has(ch)) (of[ch] = of[ch] || []).push(w); }));
    BW = { of, n: d.w.length };
  }).catch((e) => { bwP = null; throw e; }));
  async function load() {
    const get = (u) => fetch(dataUrl(u), SITE.ver ? {} : { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(u); return r.json(); });
    const [g, t, bj, dr] = await Promise.all([get('data/games.json'), get('data/talk.json'), get('data/bujian.json'), get('data/drill.json')]);
    DATA.drill = dr;
    DATA.bj = bj.chars; DATA.bjBs = bj.bs || {}; DATA.bjPy = bj.py || {}; DATA.bjLike = bj.like || []; DATA.bjSub = bj.sub || {}; DATA.bjRad = bj.rad || {}; DATA.bjPv = bj.pv || {};
    DATA.tones = g.tones.map(([hz, py, tn, lv, vi]) => ({ hz, py, tn, lv, vi }));
    DATA.sents = g.sentences;
    DATA.talk = t;
  }

  /* Màn chơi toàn màn hình (gm-full) bắt đầu ngay dưới thanh trên cùng. */
  function fitFull() { const t = $('.topbar'); document.body.style.setProperty('--tb', (t ? t.offsetHeight : 61) + 'px'); }
  if (!SITE.solo) window.addEventListener('resize', fitFull); // /choi: Motion theo dõi thanh trên

  /* ---------- giờ của ván, thẻ màn (2.36.1) ----------
     gnow(): đồng hồ của mọi trò. Khóa máy hay chuyển ứng dụng thì giờ đứng lại, mở ra chạy tiếp; đang đấu thì giờ vẫn chạy cho công bằng.
     hold(): dùng quanh việc làm trễ (tải dữ liệu, setTimeout chốt ván). Đã sang màn khác thì trả về false, việc cũ không được vẽ đè lên. */
  let away = 0, awayAt = 0;
  const gnow = () => (awayAt || performance.now()) - away;
  const asleep = () => { if (document.hidden && !DUEL.on) awayAt = awayAt || performance.now(); else if (awayAt) { away += performance.now() - awayAt; awayAt = 0; } };
  document.addEventListener('visibilitychange', asleep);
  let turnNo = 0;
  const hold = () => { const id = ++turnNo; return () => id === turnNo; };
  const finishIn = (ms, finish) => { const here = hold(); setTimeout(() => { if (here()) finish(); }, ms); };
  // tải xong mới vào ván; bấm Bắt đầu mà mạng chậm thì nút báo đang tải
  function loadThen(p, go, title) {
    const here = hold(), b = $('#gm-go, #gm-again'), t = b && b.textContent, slow = setTimeout(() => { if (b && here()) { b.disabled = true; b.textContent = 'Đang tải…'; } }, 250);
    return p.then(() => { clearTimeout(slow); if (here()) go(); }, () => {
      clearTimeout(slow); if (b) { b.disabled = false; b.textContent = t; }
      if (here()) app.innerHTML = `<div class="card"><p><b>⚠ LỖI:</b> ${title}</p><p class="note">ℹ: Kiểm tra mạng rồi chọn lại trò.</p><p><a href="#/">Về trang trò chơi</a></p></div>`;
    });
  }

  /* ---------- điều hướng ---------- */
  let cleanup = null, quitAt = 0;
  /* Nút Quay lại của điện thoại giữa ván (2.36.1): làm như nút Dừng, điểm được chốt và hiện kết quả; Quay lại lần nữa mới rời trò.
     Đang đấu: lần đầu chỉ nhắc, bấm lần nữa trong 4 giây mới là đầu hàng. Trả về true thì ở lại màn này. */
  function backInRun(e) {
    const stop = $('.gm-full:not(.xm) > .gm-hud [id$="-stop"]'), from = e && e.oldURL ? new URL(e.oldURL).hash : '';
    if (!stop || /^rd-/.test(stop.id) || !from || from === location.hash) return false;   // trong ván không có link nào, đổi địa chỉ là Quay lại
    if (DUEL.on && !DUEL.oppFF) {
      if (performance.now() - quitAt < 4000) return false;
      quitAt = performance.now(); history.pushState(null, '', from);
      const old = $('.gm-ask'); if (old) old.remove();
      document.body.insertAdjacentHTML('beforeend', '<div class="gm-ask" role="alert">Bấm Quay lại lần nữa là đầu hàng</div>');
      const el = $('.gm-ask'); setTimeout(() => el.remove(), 4000);
      return true;
    }
    if (!deskHist.length) return false;   // chưa trả lời câu nào: không có gì để giữ
    stop.click();
    if (!$('.gm-res')) return false;
    history.pushState(null, '', from);
    return true;
  }
  function route(e) {
    if (backInRun(e)) return;
    hold(); const ask = $('.gm-ask'); if (ask) ask.remove();
    if (cleanup) { cleanup(); cleanup = null; }
    keyCapture = null; deskHist = []; nxStop();
    if (DUEL.on) duelQuit(false); // rời trận giữa chừng = đầu hàng
    vsStop();
    hush();
    // nhạc sảnh chơi liền qua các trang ngoài ván; vào hoặc rời ván thì đổi bản
    if (lastSong !== 'lobby') { lastSong = null; Music.stop(); }
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    const pop = $('.dy-pop'); if (pop) pop.remove();
    if (name === 'hinh' && wasPage !== 'hinh') hxFrom = wasPage === 'radicals' ? '#/radicals' : '#/'; // nút quay lại về đúng nơi đã vào
    wasPage = name;
    const v = { tones: viewTones, order: viewOrder, taipei: viewTaipei, pairs: viewPairs, parts: viewParts, radicals: viewRad, listen: viewListen, measure: viewMeasure, fill: viewFill, chain: viewChain, conv: viewConv, nums: viewNums, opp: viewOpp, again: viewAgain, exam: (a) => EX.view(a), day: () => DY.view(), ...(MC && { mic: () => MC.view() }), ...(HX && { hinh: (a) => HX.view(a) }), level: viewLevel, keys: viewKeys, rank: viewRank, sync: viewSync, duel: viewDuel }[name] || viewHome;
    if (SITE.solo) Lobby.go(v === viewHome ? '' : name, arg, () => v(arg));
    else { v(arg); window.scrollTo(0, 0); }
  }

  /* ---------- đồng hồ đếm ngược dùng chung (v4.8.0) ----------
     Mọi trò đều tính giờ theo cấp và chế độ chơi. Số giây của tất cả các trò nằm ở TIME.
     Trò chữ rơi (Bắt thanh điệu, Lượng từ) đã tính giờ bằng tốc độ rơi theo cấp nên không có thanh giờ. */
  /* Chơi không giới hạn (người dùng 2026-12-19): các trò hỏi từng câu không còn chốt số câu; còn đúng và kịp giờ là chơi tiếp,
     sai hoặc hết giờ thì mất một mạng, hết mạng là hết ván. Sao: 1 câu đúng ★, 10 câu ★★, 20 câu ★★★. */
  const starsN = (r) => (r >= 20 ? 3 : r >= 10 ? 2 : r ? 1 : 0);
  /* ---------- Phím tắt máy tính, đổi được (người dùng 2026-12-19: "trò chơi cũng vậy") ----------
     Lưu chung với web học ở localStorage 'tocfl.keys' = { id: [phím…] } (chuỗi hoặc mảng), chỉ chứa mục đã đổi.
     Trò chơi chỉ GHI id 'g.*'. Khi đọc g.o1–g.o5 / g.go: lấy của trò chơi, chưa có thì lấy o1–o5 / go của web học, rồi mới tới mặc định.
     Tên phím = KeyboardEvent.key, một ký tự thì viết thường. */
  const KS = NS + '.keys';
  const KEYDEF = [
    ['g.o1', 'Chọn ô 1 · thanh 1', ['1', 'a']], ['g.o2', 'Chọn ô 2 · thanh 2', ['2', 'b']],
    ['g.o3', 'Chọn ô 3 · thanh 3', ['3', 'c']], ['g.o4', 'Chọn ô 4 · thanh 4', ['4', 'd']],
    ['g.o5', 'Chọn ô 5 · thanh nhẹ 輕', ['5']], ['g.o6', 'Chọn ô 6 (Nối chữ)', ['6']], ['g.go', 'Bắt đầu · Kiểm tra · Câu tiếp', ['Enter']],
    ['g.say', 'Nghe lại', [' ']], ['g.clear', 'Xóa hết (Xếp câu)', ['Backspace']], ['g.stop', 'Dừng', ['Escape']]
  ];
  const keysRaw = () => { try { const m = JSON.parse(localStorage.getItem(KS)); return m && typeof m === 'object' ? m : {}; } catch (e) { return {}; } };
  const keyList = (v) => [].concat(v).filter((x) => typeof x === 'string' && x);
  function keysOf(id, m = keysRaw()) {
    if (id in m) return keyList(m[id]);
    const web = id.replace(/^g\.(o\d|go)$/, '$1');
    if (web !== id && web in m) return keyList(m[web]);
    return KEYDEF.find((x) => x[0] === id)[2];
  }
  const nk = (k) => (k.length === 1 ? k.toLowerCase() : k);
  const hitKey = (e, id) => keysOf(id).includes(nk(e.key));
  const optIdx = (e, n) => { for (let i = 1; i <= n; i++) if (hitKey(e, 'g.o' + i)) return i - 1; return -1; };
  const KNAME = { ' ': 'Space', Escape: 'Esc', Enter: 'Enter', Backspace: '⌫', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Tab: 'Tab', Delete: 'Del' };
  const kName = (k) => KNAME[k] || (k.length === 1 ? k.toUpperCase() : k);
  let keyCapture = null; // đang chờ bấm phím mới trong trang Phím tắt
  document.addEventListener('keydown', (e) => {
    if (keyCapture) { keyCapture(e); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    const vis = (el) => el && !el.disabled && el.offsetParent !== null;
    const press = (sel) => { const el = $$(sel).find(vis); if (el) { e.preventDefault(); el.click(); } return !!el; };
    if (hitKey(e, 'g.go')) { press('#gm-go, #gm-again, .or-acts .btn.primary, #rd-next'); return; }
    if (hitKey(e, 'g.say')) { press('#ls-play, #nm-play, #cv-say, #ag-say'); return; }
    if (hitKey(e, 'g.clear')) { press('#or-clear'); return; }
    if (hitKey(e, 'g.stop')) { press('.gm-hud [id$="-stop"]'); return; }
    if (rtHit && rtHit.isConnected) { if (optIdx(e, 6) === [...rtHit.parentNode.children].indexOf(rtHit)) { e.preventDefault(); e.stopImmediatePropagation(); rtHit.click(); } return; }
    // trò không tự bắt phím: Nghe chọn chữ, Nghe số, Học bộ thủ, Ôn câu sai (các trò khác tự bắt g.o1–g.o5)
    const box = $('#ls-opts, #nm-opts, #rd-opts, #ag-opts');
    const i = box ? optIdx(e, 4) : -1;
    if (i >= 0) { const b = $$('button', box)[i]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  });
  function viewKeys() {
    let m = keysRaw(), wait = null, note = '';
    const save = () => {
      const cur = keysRaw();
      KEYDEF.forEach(([id]) => { if (id in m) cur[id] = m[id]; else Reflect.deleteProperty(cur, id); });
      localStorage.setItem(KS, JSON.stringify(cur));
    };
    const draw = () => {
      app.innerHTML = `${back('#/', 'Trò chơi')}
        <div class="gm-start gm-keys"><h1>Phím tắt</h1><p class="gm-desc">Dùng khi chơi trên máy tính có bàn phím.${SITE.solo ? '' : ' Mục nào chưa đổi ở đây thì theo phím đã đặt ở web học.'}</p>
        <div class="card gm-krows">${KEYDEF.map(([id, label]) => `<div class="gm-krow">
          <span class="gm-kl">${esc(label)}</span>
          <span class="gm-kk">${wait === id ? '<span class="note">Bấm phím mới… (Esc để hủy)</span>' : (keysOf(id, m).map((k) => `<kbd>${esc(kName(k))}</kbd>`).join('') || '<span class="note">Bỏ trống</span>')}</span>
          ${wait === id ? `<button class="btn small" data-clear="${id}">Bỏ trống</button>` : `<button class="btn small" data-k="${id}">Đổi</button>`}</div>`).join('')}
        ${note ? `<p class="note gm-knote">${note}</p>` : ''}</div>
        <button class="btn gm-go2" id="gm-kreset">Khôi phục mặc định</button></div>`;
      $$('[data-k]').forEach((b) => b.addEventListener('click', () => { sfx('tap'); wait = b.dataset.k; note = ''; draw(); }));
      $$('[data-clear]').forEach((b) => b.addEventListener('click', () => { m[wait] = []; wait = null; save(); draw(); }));
      $('#gm-kreset').addEventListener('click', () => { KEYDEF.forEach(([id]) => Reflect.deleteProperty(m, id)); wait = null; note = ''; save(); draw(); });
    };
    keyCapture = (e) => {
      if (!$('.gm-keys')) { keyCapture = null; return; }
      if (!wait) return;
      if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'Escape') { wait = null; draw(); return; }
      const k = nk(e.key), lost = [];
      KEYDEF.forEach(([id, label]) => { if (id !== wait && keysOf(id, m).includes(k)) { m[id] = keysOf(id, m).filter((x) => x !== k); lost.push(label); } });
      m[wait] = [k]; wait = null;
      note = lost.length ? `Phím <kbd>${esc(kName(k))}</kbd> đã được bỏ khỏi: ${lost.map(esc).join(', ')}.` : '';
      save(); sfx('ok'); draw();
    };
    draw();
  }
  /* ---------- Bản máy tính: ba cột (người dùng 2026-12-19 chọn "A: Ba cột") ----------
     Màn ≥ 960px: trái = thanh số liệu dựng dọc + bảng phím; giữa = sân chơi; phải = thẻ giải thích + "Câu vừa làm".
     Không sửa từng trò: sau mỗi lần vẽ lại #app, desk() chèn cột phải, dời ô giải thích (#xx-out) sang đó và gắn nhãn phím lên nút.
     Điện thoại giữ nguyên bố cục một cột. */
  const DESK = matchMedia('(min-width: 960px)');
  let deskHist = [];
  function deskText(game, k) {
    if (game === 'opp') { const [a, b] = k.slice(1).split('|'); return `${a} ${k[0] === 't' ? '↔' : '≈'} ${b}`; }
    if (game === 'fill') { const [zh, a] = k.split('|'); return `${a} · ${zh}`; }
    return k.split('|').join(' · ');
  }
  // nghĩa tiếng Việt cho mỗi dòng "Câu vừa làm" (mọi từ hiện ra đều có nghĩa)
  let viMap = null;
  // Từ cấp 5–7 (C1–C2+) ở file riêng, chỉ tải khi người chơi chọn cấp cao (v5.4.0, người dùng 2026-12-20: "đồng bộ hết")
  let wcP = null;
  const needLv = (lv) => (+lv < 5 ? Promise.resolve() : wcP || (wcP = fetch(dataUrl('data/words-c.json'), SITE.ver ? {} : { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error('words-c'); return r.json(); })
    .then((d) => { DATA.tones.push(...d.tones.map(([hz, py, tn, lv2, vi]) => ({ hz, py, tn, lv: lv2, vi }))); viMap = null; })
    .catch((e) => { wcP = null; throw e; })));
  function deskVi(game, k) {
    if (!viMap) { viMap = {}; (DATA.bj || []).forEach((c) => { if (c.vi) viMap[c.hz] = c.vi; }); (DATA.tones || []).forEach((w) => { if (w.vi) viMap[w.hz] = w.vi; }); }
    if (game === 'order') { const x = (DATA.sents || []).find((q) => q.zh === k); return x ? x.vi : ''; }
    if (game === 'fill') { const x = ((DATA.drill || {}).fill || []).find((q) => q.zh + '|' + q.a === k); return x ? x.vi : ''; }
    if (game === 'opp') { const [a, b] = k.slice(1).split('|'); return [a, b].map((w) => viMap[w] || '').filter(Boolean).join(' · '); }
    return viMap[k] || '';
  }
  function deskPush(t, vi, ok) { deskHist.unshift({ t, vi, ok }); deskHist = deskHist.slice(0, 30); desk(); }
  function deskLog(game, k, ok) { k = String(k); deskPush(deskText(game, k), deskVi(game, k), ok); }
  function desk() {
    const full = $('.gm-full');
    if (!full || !DESK.matches || full.classList.contains('xm')) return;
    let side = full.querySelector(':scope > .gm-side');
    if (!side) {
      full.classList.add('desk');
      full.insertAdjacentHTML('beforeend', `<aside class="gm-side"><div class="gm-side-out"><p class="note gm-side-ph">Giải thích hiện ở đây sau mỗi câu.</p></div>
        <h3 class="gm-side-h">Câu vừa làm</h3><ol class="gm-hist"></ol></aside>`);
      side = full.querySelector(':scope > .gm-side');
      const hud = full.querySelector(':scope > .gm-hud');
      const keyRow = (ids, label) => { const ks = ids.map((id) => keysOf(id)[0]).filter(Boolean); return ks.length ? `<div><span>${ks.map((k) => `<kbd>${esc(kName(k))}</kbd>`).join('')}</span><span>${label}</span></div>` : ''; };
      // cột trái là MỘT khung cao hết màn: thanh số liệu + bảng phím (dời .gm-hud vào, id nút Dừng giữ nguyên)
      full.insertAdjacentHTML('afterbegin', `<aside class="gm-left"><div class="gm-keyhelp"><h3 class="gm-side-h">Phím tắt</h3>${keyRow(['g.o1', 'g.o2', 'g.o3', 'g.o4'].concat(full.querySelector('.ch-six') ? ['g.o5', 'g.o6'] : []), 'chọn ô')}${keyRow(['g.go'], 'kiểm tra, câu tiếp')}${keyRow(['g.say'], 'nghe lại')}${keyRow(['g.stop'], 'dừng')}<a href="#/keys">Đổi phím</a></div></aside>`);
      const left = full.querySelector(':scope > .gm-left');
      if (full.classList.contains('v2')) { // 2.0: bảng phím gập vào một nút, cảnh không bị che
        left.insertAdjacentHTML('afterbegin', '<button class="btn small gm-kb" aria-expanded="false">Phím tắt</button>');
        const kb = left.firstChild; kb.addEventListener('click', () => { sfx('tap'); kb.setAttribute('aria-expanded', String(kb.getAttribute('aria-expanded') !== 'true')); kb.blur(); });
      }
      if (hud) left.prepend(hud);
    }
    const out = full.querySelector('.gm-arena [id$="-out"]');
    if (out) { full._out = document.createComment(''); out.before(full._out); side.querySelector('.gm-side-out').appendChild(out); }
    const hl = side.querySelector('.gm-hist');
    const top = (deskHist[0] || {}).t || '';
    if (hl.dataset.n !== String(deskHist.length) || hl.dataset.t !== top) {
      hl.dataset.n = deskHist.length; hl.dataset.t = top;
      hl.innerHTML = deskHist.length ? deskHist.map((h) => `<li class="${h.ok ? 'ok' : 'bad'}"><i></i><span><span class="zh no-tone">${esc(h.t)}</span>${h.vi ? `<br><span class="note">${esc(h.vi)}</span>` : ''}</span></li>`).join('') : '<li class="note">Chưa có câu nào.</li>';
    }
    // nhãn phím trên nút (chỉ hiện ở bản máy tính)
    $$('.ls-opts', full).forEach((box) => $$(':scope > button', box).forEach((b, i) => { if (!b.dataset.kh && i < 6) b.dataset.kh = kName(keysOf('g.o' + (i + 1))[0] || ''); }));
    $$('#tn-pad [data-t]', full).forEach((b) => { if (!b.dataset.kh) b.dataset.kh = kName(keysOf('g.o' + b.dataset.t)[0] || ''); });
    const go = full.querySelector('.or-acts .btn.primary');
    if (go && !go.dataset.kh) go.dataset.kh = kName(keysOf('g.go')[0] || '');
  }
  new MutationObserver(() => desk()).observe(app, { childList: true, subtree: true });
  // kéo cửa sổ hoặc xoay máy qua mốc ba cột: xếp lại tại chỗ, ván đang chơi giữ nguyên (2.0)
  DESK.addEventListener('change', () => {
    const f = $('.gm-full'); if (!f) { route(); return; } if (f.classList.contains('xm')) return;
    if (DESK.matches) { desk(); return; }
    const out = f.querySelector('.gm-side-out [id$="-out"]'), hud = f.querySelector('.gm-left > .gm-hud');
    if (out && f._out) f._out.replaceWith(out);
    if (hud) f.prepend(hud);
    f.querySelectorAll(':scope > .gm-left, :scope > .gm-side').forEach((x) => x.remove()); f.classList.remove('desk');
  });
  /* Mạng theo mức chơi (người dùng 2026-12-19): Dễ 5 mạng, Trung bình 3, Khó 1. Sai hoặc hết giờ mất một mạng, hết mạng là hết ván.
     Áp cho mọi trò hỏi từng câu và hai trò chữ rơi; mỗi trò nhớ mức riêng ở G[trò].life (mặc định Trung bình). */
  const LIFE = { 1: 5, 2: 3, 3: 1 };
  const lifeOpt = (g) => ({ id: 'life', label: 'Mức chơi', items: [[1, 'Dễ · 5 mạng'], [2, 'Trung bình · 3 mạng'], [3, 'Khó · 1 mạng']], cur: G[g].life || 2, set: (v) => { G[g].life = +v; } });
  const livesOf = (g) => LIFE[G[g].life] || 3;
  /* Biểu tượng mạng chọn được (người dùng 2026-12-21 "Đưa vào cài đặt, có thể tùy chọn"): G.lifeIcon, mặc định đèn lồng.
     Mỗi mẫu [sáng, tắt]; hiệu ứng mất mạng riêng từng mẫu ở games.css (.gm-lives.lf-*). */
  const LIFE_ICON = {
    lantern: ['<svg width="26" height="36" viewBox="0 0 26 36"><defs><radialGradient id="lf-la" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#ffd27a"/><stop offset=".35" stop-color="#ff6a4d"/><stop offset="1" stop-color="#b3221a"/></radialGradient></defs> <line x1="13" y1="0" x2="13" y2="4" stroke="#f5c24c" stroke-width="1.5"/><rect x="7" y="3.5" width="12" height="3.5" rx="1" fill="#f5c24c"/> <ellipse cx="13" cy="17" rx="11" ry="10.5" fill="url(#lf-la)"/> <path d="M13 6.6v20.8M7.5 7.8q-3.5 9 0 18.4M18.5 7.8q3.5 9 0 18.4" stroke="#8f1f19" stroke-width=".9" fill="none" opacity=".55"/> <rect x="7" y="26.5" width="12" height="3.5" rx="1" fill="#f5c24c"/><path d="M13 30v6M11 30.5l-.6 5M15 30.5l.6 5" stroke="#e8473c" stroke-width="1.3" stroke-linecap="round"/></svg>',
      '<svg width="26" height="36" viewBox="0 0 26 36"><line x1="13" y1="0" x2="13" y2="4" stroke="#6b6390" stroke-width="1.5"/><rect x="7" y="3.5" width="12" height="3.5" rx="1" fill="#4a4370"/> <ellipse cx="13" cy="17" rx="11" ry="10.5" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><path d="M13 6.6v20.8M7.5 7.8q-3.5 9 0 18.4M18.5 7.8q3.5 9 0 18.4" stroke="#4a4370" stroke-width=".9" fill="none"/> <rect x="7" y="26.5" width="12" height="3.5" rx="1" fill="#4a4370"/><path d="M13 30v6" stroke="#4a4370" stroke-width="1.3"/></svg>'],
    heart: ['<svg width="30" height="28" viewBox="0 0 30 28"><defs><linearGradient id="lf-hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".6" stop-color="#e8473c"/><stop offset="1" stop-color="#9b1f17"/></linearGradient></defs> <path d="M15 26 3.2 14.2a7 7 0 0 1 9.9-9.9L15 6.2l1.9-1.9a7 7 0 0 1 9.9 9.9z" fill="url(#lf-hb)" stroke="#f5c24c" stroke-width="1.6"/> <path d="M7.5 9.5q1.5-3 4.5-2.6" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/></svg>',
      '<svg width="30" height="28" viewBox="0 0 30 28"><path d="M15 26 3.2 14.2a7 7 0 0 1 9.9-9.9L15 6.2l1.9-1.9a7 7 0 0 1 9.9 9.9z" fill="#2a2450" stroke="#4a4370" stroke-width="1.6"/><path d="M15 6.5l-2 6 3 3-2 5" stroke="#4a4370" stroke-width="1.2" fill="none"/></svg>'],
    knot: ['<svg width="26" height="36" viewBox="0 0 26 36"><g><path d="M13 1v4" stroke="#e8473c" stroke-width="2"/> <rect x="5" y="5" width="16" height="16" rx="3" transform="rotate(45 13 13)" fill="none" stroke="#e8473c" stroke-width="3.2"/><rect x="9" y="9" width="8" height="8" rx="1.5" transform="rotate(45 13 13)" fill="none" stroke="#ff8a7a" stroke-width="2"/> <circle cx="13" cy="13" r="1.8" fill="#f5c24c"/><rect x="11" y="24" width="4" height="3" rx="1" fill="#f5c24c"/><path d="M13 27v8M11.5 27.5l-1 7M14.5 27.5l1 7" stroke="#e8473c" stroke-width="1.4" stroke-linecap="round"/></g></svg>',
      '<svg width="26" height="36" viewBox="0 0 26 36"><path d="M13 1v4" stroke="#4a4370" stroke-width="2"/><rect x="5" y="5" width="16" height="16" rx="3" transform="rotate(45 13 13)" fill="none" stroke="#4a4370" stroke-width="3.2"/> <rect x="11" y="24" width="4" height="3" rx="1" fill="#4a4370"/><path d="M13 27v8" stroke="#4a4370" stroke-width="1.4"/></svg>'],
    peach: ['<svg width="30" height="30" viewBox="0 0 30 30"><defs><radialGradient id="lf-pd" cx="40%" cy="60%" r="65%"><stop offset="0" stop-color="#ffe0c2"/><stop offset=".45" stop-color="#ff9f8a"/><stop offset="1" stop-color="#d9483a"/></radialGradient></defs> <path d="M15 6c6 0 11 5 11 11s-5 11-11 11S4 23 4 17 9 6 15 6z" transform="rotate(-8 15 17)" fill="url(#lf-pd)"/> <path d="M15 8q-1 9 2 19" stroke="#c23a2e" stroke-width="1" fill="none" opacity=".6"/><path d="M15 7q4-6 10-4-3 5-10 4z" fill="#2fc192"/><path d="M15 7q-5-4-9-2 3 4 9 2z" fill="#157257"/></svg>',
      '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M15 6c6 0 11 5 11 11s-5 11-11 11S4 23 4 17 9 6 15 6z" transform="rotate(-8 15 17)" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><path d="M15 7q4-6 10-4-3 5-10 4z" fill="#4a4370"/></svg>'],
    /* kiểu đấu giải (người dùng 2026-12-22 "ngầu ngầu như giải đấu") */
    shield: ['<svg width="26" height="30" viewBox="0 0 26 30"><defs><linearGradient id="lf-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#f5c24c"/><stop offset="1" stop-color="#9a6a12"/></linearGradient><linearGradient id="lf-sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ff3ff"/><stop offset="1" stop-color="#1f6fd1"/></linearGradient></defs><path d="M13 1 24 5v8c0 7.5-4.6 13-11 16C6.6 26 2 20.5 2 13V5z" fill="url(#lf-sh)"/><path d="M13 4.2 21 7.2v6c0 5.6-3.3 9.9-8 12.3-4.7-2.4-8-6.7-8-12.3v-6z" fill="#14123a"/><path d="M13 6.5 18.6 8.6v4.6c0 4-2.2 7.2-5.6 9.2-3.4-2-5.6-5.2-5.6-9.2V8.6z" fill="url(#lf-sc)"/><path d="M13 9l1.6 3.4 3.6.4-2.7 2.4.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.7-2.4 3.6-.4z" fill="#eaffff"/></svg>',
      '<svg width="26" height="30" viewBox="0 0 26 30"><path d="M13 1 24 5v8c0 7.5-4.6 13-11 16C6.6 26 2 20.5 2 13V5z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><path d="M13 4.5l-2 6 3.5 4-2.5 5.5 1.5 5" stroke="#4a4370" stroke-width="1.2" fill="none"/></svg>'],
    flame: ['<svg width="24" height="32" viewBox="0 0 24 32"><defs><linearGradient id="lf-fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3d1f"/><stop offset=".55" stop-color="#ff8a1f"/><stop offset="1" stop-color="#ffd84a"/></linearGradient></defs><path d="M12 1c1 5 7 8.5 7.6 15.5C20.3 24 16.6 31 12 31S3.7 27 3.7 20.5c0-4.6 2.6-6.8 4-9.2.4 2.6 1.2 4 2.4 4.6C10.4 10.6 9.4 6 12 1z" fill="url(#lf-fl)"/><path d="M12 14c.6 3.2 4.2 5.2 4.2 9.2 0 3.6-2 6.2-4.2 6.2s-4.2-2.2-4.2-5.4c0-2.4 1.4-3.6 2.2-5 .3 1.4.8 2.2 1.4 2.4.2-2.4-.3-5 .6-7.4z" fill="#fff2b0"/></svg>',
      '<svg width="24" height="32" viewBox="0 0 24 32"><path d="M12 1c1 5 7 8.5 7.6 15.5C20.3 24 16.6 31 12 31S3.7 27 3.7 20.5c0-4.6 2.6-6.8 4-9.2.4 2.6 1.2 4 2.4 4.6C10.4 10.6 9.4 6 12 1z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><circle cx="12" cy="25" r="1.6" fill="#8f1f19"/></svg>'],
    crystal: ['<svg width="22" height="32" viewBox="0 0 22 32"><defs><linearGradient id="lf-cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9f7ff"/><stop offset=".5" stop-color="#5ad1ff"/><stop offset="1" stop-color="#6a3df0"/></linearGradient></defs><path d="M11 1 20 11 11 31 2 11z" fill="url(#lf-cr)"/><path d="M11 1 14 11 11 31 8 11zM2 11h18" stroke="#eaffff" stroke-width=".8" fill="none" opacity=".75"/><path d="M11 1 2 11h6z" fill="#fff" opacity=".45"/></svg>',
      '<svg width="22" height="32" viewBox="0 0 22 32"><path d="M11 1 20 11 11 31 2 11z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><path d="M2 11h18M9 4l4 7-3 6 2 6" stroke="#4a4370" stroke-width="1" fill="none"/></svg>'],
    sword: ['<svg width="20" height="34" viewBox="0 0 20 34"><defs><linearGradient id="lf-sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9f6ff"/><stop offset=".5" stop-color="#9fd8ff"/><stop offset="1" stop-color="#4a7fb8"/></linearGradient></defs><path d="M10 1 13 6v16H7V6z" fill="url(#lf-sw)"/><path d="M10 2v20" stroke="#fff" stroke-width=".8" opacity=".8"/><path d="M2 22h16l-1.5 2.6h-13z" fill="#f5c24c"/><rect x="8.5" y="24.6" width="3" height="6" fill="#8f1f19"/><circle cx="10" cy="31.8" r="2" fill="#f5c24c"/><circle cx="10" cy="23.3" r="1.2" fill="#e8473c"/></svg>',
      '<svg width="20" height="34" viewBox="0 0 20 34"><path d="M7 13l6-2v11H7z" fill="#2a2450" stroke="#4a4370" stroke-width="1"/><path d="M2 22h16l-1.5 2.6h-13z" fill="#4a4370"/><rect x="8.5" y="24.6" width="3" height="6" fill="#2a2450" stroke="#4a4370" stroke-width=".8"/><circle cx="10" cy="31.8" r="2" fill="#4a4370"/></svg>'],
    /* quà của chuỗi ngày học (2.37.0, games/day.js GIFTS): trà sữa trân châu, đèn trời, Ngọc Sơn, Taipei 101, mặt trời mọc */
    tea: ['<svg width="22" height="32" viewBox="0 0 22 32"><path d="M14 1.5 11 14" stroke="#ff8a7a" stroke-width="2.6" stroke-linecap="round"/><path d="M3 10h16l-1.8 19.4A2 2 0 0 1 15.2 31H6.800a2 2 0 0 1-2-1.600z" fill="#dca268"/><path d="M3 10h16l-.5 5q-4 2-7.5 0t-7.5 0z" fill="#ffe6c4"/><rect x="1.5" y="7.5" width="19" height="3.4" rx="1.7" fill="#fff6e6"/><g fill="#43210f"><circle cx="7.5" cy="28" r="1.7"/><circle cx="11.3" cy="28.3" r="1.7"/><circle cx="15" cy="27.8" r="1.7"/><circle cx="9.3" cy="24.9" r="1.7"/><circle cx="13.2" cy="24.7" r="1.7"/></g></svg>',
      '<svg width="22" height="32" viewBox="0 0 22 32"><path d="M3 10h16l-1.8 19.4A2 2 0 0 1 15.2 31H6.800a2 2 0 0 1-2-1.600z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><rect x="1.5" y="7.5" width="19" height="3.4" rx="1.7" fill="#4a4370"/></svg>'],
    sky: ['<svg width="26" height="32" viewBox="0 0 26 32"><defs><linearGradient id="lf-sk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0b8"/><stop offset=".4" stop-color="#ffb04a"/><stop offset="1" stop-color="#e2502f"/></linearGradient></defs><path d="M2.5 11C2.5 3.5 7 1 13 1s10.5 2.5 10.5 10c0 6-2.5 10-3.5 16H6c-1-6-3.5-10-3.5-16z" fill="url(#lf-sk)"/><path d="M9.5 1.600Q6.5 12 10 27M16.5 1.600Q19.5 12 16 27" stroke="#a8331d" stroke-width=".9" fill="none" opacity=".5"/><ellipse cx="13" cy="27" rx="7" ry="1.8" fill="#8f3a1c"/><path d="M13 23q2.6 2.6 1.6 5a1.8 1.8 0 0 1-3.2 0q-1-2.4 1.6-5z" fill="#fffbe0"/></svg>',
      '<svg width="26" height="32" viewBox="0 0 26 32"><path d="M2.5 11C2.5 3.5 7 1 13 1s10.5 2.5 10.5 10c0 6-2.5 10-3.5 16H6c-1-6-3.5-10-3.5-16z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><ellipse cx="13" cy="27" rx="7" ry="1.8" fill="#4a4370"/></svg>'],
    jade: ['<svg width="34" height="28" viewBox="0 0 34 28"><defs><linearGradient id="lf-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58d6b0"/><stop offset="1" stop-color="#12584a"/></linearGradient></defs><path d="M22 9 33 27H12z" fill="#2c8f78"/><path d="M14 2 28 27H1z" fill="url(#lf-jd)"/><path d="M14 2 19.6 12l-2.8-1.2-2.3 2.7-2.6-2.5-3.2 1.500z" fill="#fff"/><path d="M22 9l3.6 5.9-2.6-.6-1.6 1.400z" fill="#e9fbf5"/></svg>',
      '<svg width="34" height="28" viewBox="0 0 34 28"><path d="M22 9 33 27H12zM14 2 28 27H1z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/></svg>'],
    t101: ['<svg width="20" height="36" viewBox="0 0 20 36"><defs><linearGradient id="lf-tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9af0e2"/><stop offset=".5" stop-color="#46b7b0"/><stop offset="1" stop-color="#1d6a78"/></linearGradient></defs><path d="M10 0v6" stroke="#ffe9a8" stroke-width="1.6" stroke-linecap="round"/><g fill="url(#lf-tw)"><path d="M7.5 5h5l.8 3H6.700zM5.2 8h9.600l-1.3 4.200h-7zM5.2 12.600h9.600l-1.3 4.200h-7zM5.2 17.200h9.600l-1.3 4.200h-7zM5.2 21.800h9.600l-1.3 4.200h-7zM5.5 26.400h9l2.5 9H3z"/></g><path d="M5.2 8h9.600M5.2 12.600h9.600M5.2 17.200h9.600M5.2 21.800h9.6" stroke="#ffe9a8" stroke-width=".9"/></svg>',
      '<svg width="20" height="36" viewBox="0 0 20 36"><path d="M7.5 5h5l.8 3H6.700zM5.2 8h9.600l-1.3 4.200h-7zM5.2 12.600h9.600l-1.3 4.200h-7zM5.2 17.200h9.600l-1.3 4.200h-7zM5.2 21.800h9.600l-1.3 4.200h-7zM5.5 26.400h9l2.5 9H3z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/></svg>'],
    sun: ['<svg width="32" height="28" viewBox="0 0 32 28"><defs><radialGradient id="lf-su" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ffd05e"/><stop offset="1" stop-color="#ff8a3a"/></radialGradient></defs><path d="M16 1v4M5.5 5l2.6 3.200M26.5 5l-2.6 3.200M1 14l4 1.200M31 14l-4 1.2" stroke="#ffcf6a" stroke-width="2" stroke-linecap="round"/><path d="M7 21a9 9 0 0 1 18 0z" fill="url(#lf-su)"/><path d="M1 21h30M5 25h22" stroke="#ff9f5a" stroke-width="2" stroke-linecap="round"/></svg>',
      '<svg width="32" height="28" viewBox="0 0 32 28"><path d="M7 21a9 9 0 0 1 18 0z" fill="#2a2450" stroke="#4a4370" stroke-width="1.2"/><path d="M1 21h30M5 25h22" stroke="#4a4370" stroke-width="2" stroke-linecap="round"/></svg>'],
  };
  const LIFE_NAMES = [['lantern', '燈 Đèn lồng'], ['heart', '心 Trái tim'], ['knot', '結 Nút thắt'], ['peach', '桃 Đào tiên'], ['shield', '盾 Khiên'], ['flame', '炎 Ngọn lửa'], ['crystal', '晶 Pha lê'], ['sword', '劍 Kiếm'], ['tea', '茶 Trà sữa'], ['sky', '天燈 Đèn trời'], ['jade', '玉山 Ngọc Sơn'], ['t101', '101 Tháp Đài Bắc'], ['sun', '日 Mặt trời mọc']];
  const lifeOpen = (v) => !DY || DY.unlocked(v);   // năm mẫu sau là quà của chuỗi ngày học
  const lifeIco = () => (LIFE_ICON[G.lifeIcon] && lifeOpen(G.lifeIcon) ? G.lifeIcon : 'lantern');
  const hearts = (n, max) => { const f = lifeIco(), I = LIFE_ICON[f]; return `<span class="gm-lives lf-${f}">${Array.from({ length: max }, (_, k) => `<i class="${k < n ? 'on' : ''}">${k < n ? I[0] : I[1]}</i>`).join('')}</span>`; };
  const lifeUI = (n, max) => { if (max) Music.tense(max === 1 ? 0.9 : 1 - n / max * 0.75); const h = $('.gm-hud .gm-lives'); if (h) h.outerHTML = hearts(n, max); const t = $('.gm-hud .gm-lives'); if (t && t.children[n]) t.children[n].classList.add('lost'); };
  /* Nhãn cấp TOCFL (người dùng 2026-12-19: làm nổi bật cấp độ): mỗi cấp một màu, A1 ngọc · A2 lam · B1 vàng · B2 đỏ. */
  // nhãn cấp TOCFL; nhận 'A1'…'C2+' hoặc số cấp TBCL 1–7 (v5.4.0: từ vựng đủ 7 cấp)
  const TOC = ['', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'C2+'];
  const LV7 = [1, 2, 3, 4, 5, 6, 7].map((n) => [n, TOC[n]]);   // nút chọn cấp A1…C2+ dùng chung (trò lấy từ trong kho từ TOCFL)
  const LV4 = [1, 2, 3, 4].map((n) => [n, TOC[n]]);            // trò có dữ liệu riêng chỉ tới B2
  const lvTag = (lv) => { const t = typeof lv === 'number' ? TOC[lv] : lv; return TOC.includes(t) && t ? `<span class="gm-lv lv-${t.replace('+', 'p')}">${t}</span>` : ''; };
  const endBtn = (id, ok, more, label) => `<button class="btn primary" id="${id}">${ok && more ? label || 'Câu tiếp' : 'Xem kết quả'}</button>`;
  const OTIME = { A1: 4, A2: 5, B1: 5, B2: 6, C1: 6, C2: 7, 'C2+': 7 };   // Xếp câu: giây mỗi mảnh theo cấp (C dài, chữ khó → thêm giờ)
  const TIME = {
    bonus: { pairs: 2 },   // giây cộng thêm mỗi lần đúng, chỉ trò tính giờ cả lượt
    order: (lv, tiles) => tiles * (OTIME[lv] || 5) + 8,          // mỗi câu, theo số mảnh
    fill: (lv, q) => ({ A1: 12, A2: 15, B1: 18, B2: 20, C1: 22, C2: 24, 'C2+': 26 }[lv || q.lv] || 15) + (fillParts(q).length > 1 ? 4 : 0)
      + (q.p ? (q.i ? 6 : Math.ceil(q.zh.length / ({ A1: 2.5, A2: 3 }[q.lv] || 4))) : 0),   // đoạn văn: chỗ đầu có thêm giờ đọc cả đoạn
    listen: (lv, show) => ({ 1: 12, 2: 10, 3: 9, 4: 8, 5: 9, 6: 9, 7: 9 }[lv] || 10) + (show === 'py' ? 0 : 2), // hiện pinyin thì dễ hơn → ít giờ hơn
    pairs: (lv, mode) => ({ 1: 60, 2: 60, 3: 65, 4: 70, 5: 75, 6: 80, 7: 80 }[lv] || 60) + (mode === 'nv' ? 15 : 0), // cả ván; tìm nghĩa phải đọc nhiều hơn
    parts: (mode, hard, n) => mode === 'build' ? 12 + n * 5 + (hard ? 6 : 0) : mode === 'fam' ? (hard ? 30 : 25) : (hard ? 10 : 8),
    rad: (ask) => (ask === 'zh' ? 12 : 10),
    conv: 10,                                               // như đề TOCFL trên máy tính: nghe xong câu hỏi có 10 giây
    chain: (lv) => ({ 1: 90, 2: 75, 3: 60, 4: 50, 5: 60, 6: 60, 7: 60 }[lv] || 75),                             // cả ván
    chainAdd: (n) => Math.max(1, 3 - Math.floor(n / 12)),   // Nối chữ: giây cộng mỗi từ, càng về sau càng ít để ván có hồi kết
    chainGoal: (g) => Math.max(4, 12 - g * 2),              // tới đích lần 1 được 10 giây, rồi 8, 6, 4
    nums: (lv, k) => ({ 1: 10, 2: 12, 3: 14, 4: 14 }[lv] || 12) + ({ phone: 4, order: 6, serial: 6, item: 4, model: 4, plate: 2 }[k] || 0),   // số, mã dài hơn thì thêm giờ
    opp: (lv, kind) => ({ 1: 10, 2: 9, 3: 8, 4: 8, 5: 9, 6: 9, 7: 9 }[lv] || 9) + (kind === 'mix' ? 2 : 0),
    again: { tones: 12, pairs: 12, measure: 12, chain: 15, parts: 15, conv: 15 },   // Ôn câu sai: các loại câu không có giờ riêng cho từng câu ở trò gốc
    taipei: (lv) => ({ A1: 30, A2: 28, B1: 25, B2: 22, C1: 24, C2: 26, 'C2+': 28 }[lv] || 28)                          // mỗi lượt thoại
  };
  // màu thanh giờ (người dùng 2026-12-18): xanh → còn một nửa thì vàng → 10 giây cuối thì đỏ.
  // Giờ ngắn (≤ 20 giây) thì đỏ ở 1/4 cuối, để thanh không đỏ ngay từ đầu.
  function clockTint(el, l, sec) {
    if (sec > 30) Music.tense(1 - l); // trò tính giờ cả ván (Nối chữ): giờ càng ít nhạc càng gấp
    const red = l * sec <= (sec > 20 ? 10 : sec / 4);
    el.classList.toggle('low', red);
    el.classList.toggle('mid', !red && l <= 0.5);
  }
  // thanh giờ + số giây còn lại bên phải (người dùng 2026-12-18: hiện thời gian đếm ngược)
  const timeBar = (id) => `<div class="gm-clockrow"><div class="fl-time gm-clock" id="${id}"><i></i></div><b class="gm-sec" id="${id}-s" aria-live="off"></b></div>`;
  // số giây là số lật (v5.7.2, js/flip.js): chỉ chữ số đổi mới lật
  const secLeft = (el, l, sec) => { const t = el && el.parentNode.querySelector('.gm-sec'); if (t) Flip.set(t, Math.ceil(l * sec - 0.001)); };
  // chạy thanh giờ trong #id; hết giờ → onEnd(). Rời màn (thanh bị gỡ) thì tự dừng.
  function clock(id, sec, onEnd) {
    const el = $('#' + id), bar = el && el.querySelector('i'), T = sec * 1000;
    let tm = 0, tEnd = gnow() + T;
    secLeft(el, 1, sec);
    const left = () => Math.max(0, (tEnd - gnow()) / T);
    const stop = () => { clearInterval(tm); tm = 0; };
    /* cộng giây khi trả lời đúng (người dùng 2026-12-19, tùy trò: chỉ trò tính giờ cả lượt). Thanh không vượt quá đầy. */
    const add = (s2) => {
      if (!tm) return;
      tEnd = Math.min(gnow() + T, tEnd + s2 * 1000);
      const row = el && el.parentNode; if (!row) return;
      const p = document.createElement('span'); p.className = 'gm-plus' + (s2 < 0 ? ' cut' : ''); p.textContent = (s2 < 0 ? '−' : '+') + Math.abs(s2) + ' giây';
      row.appendChild(p); setTimeout(() => p.remove(), 1200);
    };
    const run = () => setInterval(() => {
      if (!el || !el.isConnected) { stop(); return; }
      const l = left();
      bar.style.transform = `scaleX(${l.toFixed(3)})`;
      clockTint(el, l, sec); secLeft(el, l, sec);
      if (l <= 0) { stop(); onEnd(); }
    }, 100);
    tm = run();
    // dừng đồng hồ cả ván trong lúc đọc đáp án và chờ sang câu (Nối chữ)
    let rest = 0;
    const pause = () => { if (!tm) return; rest = tEnd - gnow(); stop(); };
    const resume = () => { if (tm || !rest) return; tEnd = gnow() + rest; rest = 0; tm = run(); };
    return { stop, left, add, pause, resume };
  }
  const secTxt = (s) => (s >= 60 ? `${Math.floor(s / 60)} phút${s % 60 ? ' ' + (s % 60) + ' giây' : ''}` : `${s} giây`);

  /* ---------- màn bắt đầu & màn kết quả dùng chung cho mọi trò ---------- */
  // opts: [{ id, label, items: [[giá trị, nhãn]], cur, set(v) }]
  function startScreen(o) {
    hold();
    if (DUEL.on) duelQuit(); // bấm Dừng giữa trận đấu = bỏ cuộc (Hỗn hợp: mọi vòng còn lại 0 điểm)
    if (o.life) o.opts = o.opts.concat([lifeOpt(o.life)]);
    const html = `${SITE.solo ? '' : back(o.back || '#/', 'Trò chơi')}
      <div class="gm-start">
        <div class="gm-em xl c${o.c}">${esc(o.zh)}</div>
        <h1>${esc(o.title)}</h1>
        <p class="gm-desc">${esc(o.desc)}</p>
        ${o.opts.map((op) => `<div class="gm-opt"><div class="gm-opt-l">${esc(op.label)}</div><div class="gm-picks" data-op="${op.id}">${op.items.map(([v, l]) => `<button class="gm-pick${String(v) === String(op.cur) ? ' on' : ''}" data-v="${v}">${esc(l)}</button>`).join('')}</div></div>`).join('')}
        ${o.time ? `<p class="gm-time" id="gm-time">${o.time()}</p>` : ''}
        <button class="btn primary gm-go" id="gm-go">Bắt đầu</button>
        ${SITE.solo && o.duel && Rank.on() ? '<button class="btn gm-go2" id="gm-vsgo">Đấu với bạn</button>' : ''}
        ${o.best ? `<p class="gm-best">${o.best}</p>` : ''}
        ${o.note ? `<details class="gm-how"><summary>Cách chơi</summary><p class="note gm-note">${esc(o.note)}</p></details>` : ''}
      </div>`;
    if (SITE.solo) { Motion.stop(); if (!$('.lb-home')) viewHome(); Lobby.openSheet(app, html); } else app.innerHTML = html;
    $$('.gm-picks').forEach((box) => box.addEventListener('click', (e) => {
      const b = e.target.closest('.gm-pick'); if (!b) return;
      sfx('tap');
      $$('.gm-pick', box).forEach((x) => x.classList.toggle('on', x === b));
      o.opts.find((x) => x.id === box.dataset.op).set(b.dataset.v); saveG();
      const tm = $('#gm-time'); if (tm && o.time) tm.innerHTML = o.time();
    }));
    $('#gm-go').addEventListener('click', () => { Sound.fresh(); sfx('go'); if (DUEL.on) duelOff(); if (SITE.solo) Motion.start(); Rank.begin(); abFrom = abNow(); deskHist = []; o.go(); });
    const vsb = $('#gm-vsgo');
    if (vsb) vsb.addEventListener('click', () => {
      sfx('tap');
      const opts = {};
      $$('.gm-picks').forEach((box) => { const on = $('.gm-pick.on', box); if (on) opts[box.dataset.op] = on.dataset.v; });
      if (opts.src === 'mine') opts.src = 'all';
      vsb.disabled = true; vsb.textContent = 'Đang tạo phòng…';
      Rank.ready().then(() => Rank.call('/api/duel', { method: 'POST', body: { game: o.duel, opts } }))
        .then((j) => { location.hash = '#/duel/' + j.code; })
        .catch((e) => { vsb.disabled = false; vsb.textContent = 'Đấu với bạn'; const n = $('#gm-time') || vsb; n.insertAdjacentHTML('afterend', `<p class="note">${esc(e.message)}</p>`); });
    });
    // vào từ phòng đấu: dùng đúng tùy chọn của phòng rồi bắt đầu ngay
    if (DUEL.pend && DUEL.pend.game === o.duel) {
      const P = DUEL.pend; DUEL.pend = null;
      o.opts.forEach((op) => { if (op.id in P.opts && String(op.cur) !== String(P.opts[op.id])) op.set(P.opts[op.id]); });
      document.documentElement.classList.add('duel');
      Object.assign(DUEL, { on: true, ff: false, oppFF: false, code: P.code, game: P.game, seen: {}, ok: DUEL.mix ? DUEL.ok : 0, n: DUEL.mix ? DUEL.n : 0, vs: P.vs, round: P.round == null ? null : P.round });
      /* Hỗn hợp (người dùng 2026-12-21): tắt pinyin và nghĩa tiếng Việt, nhạc dàn nhạc gay cấn tăng dần */
      if (P.round != null) { document.documentElement.classList.add('duel-mix'); applySettings(); }
      DUEL.seed = P.seed; seedRand(P.seed); Rank.begin(); vsShow(); abFrom = abNow(); o.go();
    }
  }
  function resultScreen(o) {
    hold(); deskHist = [];
    app.innerHTML = `${SITE.solo ? Lobby.dawn('low', o.stars == null ? 1 : o.stars / 3) : ''}<div class="gm-start gm-res">
        <div class="gm-em xl c${o.c}">${esc(o.zh)}</div>
        ${o.stars != null ? `<div class="tp-stars big">${[1, 2, 3].map((k) => `<i class="${k <= o.stars ? 'on' : ''}"></i>`).join('')}</div>` : ''}
        <div class="gm-big">${esc(o.big)}</div>
        <p class="gm-desc">${o.sub}</p>${o.extra || ''}${abLine()}
        <button class="btn primary gm-go" id="gm-again">${esc(o.againLabel || 'Chơi lại')}</button>
        <a class="btn gm-go2" href="${o.home || '#/'}">${esc(o.homeLabel || 'Trò khác')}</a>
        ${SITE.solo && o.big ? '<a class="btn gm-go2" href="#/rank">Xem xếp hạng</a>' : ''}
      </div>
      ${o.list ? `<h2 class="gm-h2">${esc(o.listTitle)}</h2><div class="card gm-review">${o.list}<p class="note">${esc(o.listNote)}</p></div>` : ''}`;
    $('#gm-again').addEventListener('click', () => { Rank.begin(); abFrom = abNow(); o.again(); });
    if (DUEL.done && DUEL.mix && DUEL.done.round != null && DUEL.done.round < DUEL.mix.list.length - 1) {
      const d = DUEL.done, M = DUEL.mix, nx = d.round + 1; DUEL.done = null;
      app.innerHTML = `${Lobby.dawn('low', nx / M.list.length)}<div class="gm-start gm-lobby pg-round"><div class="pg-steps">${M.list.map((g, i) => `<i class="${i < nx ? 'on' : i === nx ? 'now' : ''}"></i>`).join('')}</div><h1>Xong vòng ${nx}/${M.list.length}</h1>
        <p class="gm-desc">${esc(VS_GAMES[d.game])}: <b>${esc(VS_LOW[d.game] ? (d.score ? fmtT(d.score) : 'chưa xong') : d.score)}</b></p>
        <p class="gm-desc">Vòng ${nx + 1}: <b>${esc(VS_GAMES[M.list[nx]])}</b></p><div class="gm-count" id="mx-count">3</div></div>`;
      let k = 3;
      d.p.catch(() => {});
      const t = setInterval(() => { const el = $('#mx-count'); if (!el) { clearInterval(t); return; } k--; if (k > 0) { el.textContent = k; sfx('tap'); return; } clearInterval(t); startMixRound(nx); }, 1000);
      return;
    }
    if (DUEL.done) { const d = DUEL.done; DUEL.done = null; DUEL.mix = null; app.insertAdjacentHTML('afterbegin', '<div class="card gm-vsres" id="gm-vsres"><p class="note">Đang chờ kết quả trận đấu…</p></div>'); duelResult(d); }
    if (o.win) sfx('win');
    if (DY) DY.after($('.gm-res'));
  }

  /* ---------- trang chủ ---------- */
  function viewHome() {
    const tb = Math.max(0, ...Object.values(G.talk.best || {}));
    const nkAll = DATA.bj.filter((c) => known(c.hz)).length;
    const lb = Math.max(0, ...Object.values(G.listen.best));
    LB.length = 0;
    app.innerHTML = `
      ${SITE.solo ? `<div class="lb-home">${Lobby.dawn('home')}<section class="card lb-hero" id="lb-hero">${heroHtml()}</section>
      ${Rank.on() ? `<a class="card lb-act main" href="#/duel"><span class="zh">鬥</span><b>Đấu trực tiếp</b><small>Solo một trò hoặc Hỗn hợp</small></a>` : ''}
      ${statsCard()}
      <section class="st" aria-label="Trò nổi bật"><div class="st-body"></div><div class="st-dots" aria-hidden="true"></div></section>
      <section class="card lb-rk"><a class="lb-act" href="#/rank"><span class="zh">榜</span><b>Xếp hạng</b><small>Điểm tổng mọi trò, solo</small></a>
        ${Rank.on() ? `<button class="lb-tt" id="lb-tt" aria-expanded="${!!G.homeTop}" aria-controls="lb-fold">Top tuần ${ic('next')}</button><div class="lb-fold" id="lb-fold"${G.homeTop ? '' : ' inert'}><div id="lb-top"><p class="note">Đang tải…</p></div></div>` : ''}</section>
      <div class="lb-main">`
      : '<div class="gm-hero"><h1 class="gm-logo">華語遊記</h1><p>Mỗi trò 2–3 phút. Câu chơi sai sẽ gặp lại ở ván sau.</p></div>'}
      <div class="${SITE.solo ? 'lb-grid' : 'gm-list'}">
        ${DY ? card('#/day', '程', 'Hành trình', DY.desc(), DY.badge(), 2) : ''}
        ${EX ? card('#/exam', '考', 'Kỳ thi TOCFL', 'Thi thử Nghe và Đọc, độ khó tự đổi theo sức như đề thật 2027, chấm trên thang 700', EX.badge(), 1) : ''}
        ${card('#/conv', '播', 'Nghe hội thoại', 'Nghe đoạn hội thoại, thông báo như đề thi, chọn đáp án trong 10 giây, hết ván tính điểm TOCFL', G.conv.last ? `TOCFL ${G.conv.last.s} · ${cvLevel(G.conv.last.s)}` : '', 1)}
        ${SITE.solo ? card('#/again', '溫', 'Ôn câu sai', agDesc(), agBadge(), 2) : ''}
        ${card('#/tones', '聲', 'Bắt thanh điệu', 'Chữ rơi xuống, chạm đúng thanh trước khi chạm đáy', G.tones.best ? 'Kỷ lục ' + G.tones.best : '', 3)}
        ${card('#/order', '句', 'Xếp câu', 'Bắn gạch chữ lên, xếp thành câu đúng ngữ pháp', G.order.best ? 'Kỷ lục ' + G.order.best + ' câu' : '', 1)}
        ${card('#/pairs', '對', 'Lật cặp', 'Nghe thẻ loa, tìm thẻ chữ hoặc nghĩa khớp với nó', G.pairs.best[G.pairs.mode + G.pairs.lv] ? 'Tốt nhất ' + fmtT(G.pairs.best[G.pairs.mode + G.pairs.lv]) : '', 2)}
        ${card('#/listen', '聽', 'Nghe chọn chữ', 'Nghe từ, chạm đúng chữ Hán giữa các từ đọc gần giống', G.listen.best[G.listen.lv] ? 'Kỷ lục ' + G.listen.best[G.listen.lv] : '', 1)}
        ${card('#/parts', '部', 'Ghép bộ thủ', 'Ghép chữ từ bộ phận, tìm họ chữ, tìm bộ gợi âm', nkAll ? 'Thuộc ' + nkAll : '', 0)}
        ${card('#/radicals', '首', 'Học bộ thủ', 'Nhớ 214 bộ thủ: hình, âm Hán Việt, nghĩa, chữ hay gặp', radKnown(radList('all')) ? 'Nhớ ' + radKnown(radList('all')) + '/214' : '', 2)}
        ${HX ? card('#/hinh', '象', 'Bộ thủ bằng hình', 'Mỗi bộ thủ một hình cử động, coi hình biến thành chữ', '214 hình', 3) : ''}
        ${card('#/measure', '量', 'Lượng từ', 'Danh từ rơi xuống, chạm đúng lượng từ: 本, 張, 件, 條…', G.measure.best[G.measure.lv] ? 'Kỷ lục ' + G.measure.best[G.measure.lv] : '', 1)}
        ${card('#/fill', '填', 'Điền từ', 'Chọn từ đúng cho chỗ trống: từ vựng, ngữ pháp, đoạn văn kiểu đề TOCFL', G.fill.best[G.fill.lv] ? 'Kỷ lục ' + G.fill.best[G.fill.lv] : '', 2)}
        ${card('#/chain', '接', 'Nối chữ', 'Ghép chữ thành từ, tìm đường tới chữ Đích', G.chain.best[G.chain.lv] ? 'Kỷ lục ' + G.chain.best[G.chain.lv] : '', 0)}
        ${card('#/nums', '數', 'Nghe số, giá, giờ', 'Giá, giờ, ngày, số điện thoại, mã đơn hàng, mã hàng, số seri, biển số kiểu Đài Loan, đề tự sinh', G.nums.best[G.nums.kind + G.nums.lv] ? 'Kỷ lục ' + G.nums.best[G.nums.kind + G.nums.lv] : '', 3)}
        ${card('#/opp', '反', 'Trái nghĩa, đồng nghĩa', 'Chọn từ trái nghĩa 大 → 小 hoặc đồng nghĩa 高興 → 快樂', G.opp.best[G.opp.kind + G.opp.lv] ? 'Kỷ lục ' + G.opp.best[G.opp.kind + G.opp.lv] : '', 1)}
        ${SITE.solo ? '' : card('../canh/', '景', 'Khung cảnh 3D', 'Đi trong phố Đài Bắc, chạm đồ vật để học chữ, đi làm 店員', '', 2)}
        ${card('#/taipei', '話', 'Giao tiếp', SITE.talk2 ? 'Sống trong phố Nguyệt Hà: chọn vai, nhắn tin với mọi người, câu đáp làm truyện rẽ nhánh' : 'Trò chuyện liền mạch trong 12 chủ đề đời sống, A1 → B2, mỗi ván một khác', tb ? 'Kỷ lục ' + tb : '', 3)}
      </div>${SITE.solo ? '</div></div>' : ''}
      <div class="gm-stats"${SITE.solo ? ' hidden' : ''}>
        <div><b>${G.tones.best || 0}</b><span>Kỷ lục thanh điệu</span></div>
        <div><b>${G.order.best || 0}</b><span>Kỷ lục xếp câu</span></div>
        <div><b>${lb}</b><span>Điểm nghe cao nhất</span></div>
        <div><b>${nkAll}</b><span>Chữ đã thuộc</span></div>
        <div><b>${G.parts.best || 0}/10</b><span>Ghép chữ tốt nhất</span></div>
        <div><b>${tb}</b><span>Kỷ lục giao tiếp</span></div>
      </div>
      ${false ? `<a class="card gm-card gm-rankcard" href="#/duel"><span class="gm-em c0">鬥</span><span class="gm-txt"><b>Đấu trực tiếp</b><span class="note">Hai người cùng chơi một bộ câu, thấy điểm của nhau</span></span><span class="go">${ic('next')}</span></a>` : ''}
      ${false ? `<a class="card gm-card gm-rankcard" href="#/rank"><span class="gm-em c2">榜</span><span class="gm-txt"><b>Bảng xếp hạng</b><span class="note">Tổng thể có bậc hạng, từng trò, từng cấp · tuần này và mọi lúc</span></span><span class="gm-badge">${esc(Rank.me().name)}</span><span class="go">${ic('next')}</span></a>` : ''}
      <p class="note gm-foot"><span id="gm-sync"></span><span class="gm-klink"> <a href="#/keys">Phím tắt máy tính</a>.</span>${window.speechSynthesis ? '' : ' Máy chưa có giọng đọc tiếng Trung nên các nút nghe sẽ im.'}</p>`;
    if (SITE.solo) Lobby.sun(tierPc()), Lobby.stage($('.st'), LB, '#/' + agFirst(), (g) => { if (g.href !== '#/day') { G.last = g.href.slice(2); saveG(); } });
    weakGo($('.lb-weak'), weakPick());
    homeTop();
    footNote();
    if (SITE.solo && !DUEL.pend) music('lobby');
  }
  /* ---------- Cài như ứng dụng (2.0): mở toàn màn hình từ màn hình chính, chơi được khi mất mạng ---------- */
  const App = (() => {
    let ask = null;
    const inApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    (typeof View === 'undefined' ? window : View.win).addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ask = e; paint(); });
    addEventListener('appinstalled', () => { ask = null; paint(); });
    function paint() {
      const el = $('#ap-in'); if (!el) return;
      el.innerHTML = inApp() ? '<p class="note">Bạn đang chơi trong ứng dụng.</p>'
        : ask ? '<button class="btn primary" id="ap-go">Cài ứng dụng</button>'
          : `<p class="note">${ios ? 'Trong Safari, bấm nút Chia sẻ rồi chọn "Thêm vào MH chính".' : 'Mở trình đơn của trình duyệt rồi chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính".'}</p>`;
      const b = $('#ap-go'); if (b) b.addEventListener('click', () => { const a = ask; ask = null; a.prompt(); a.userChoice.then(paint, paint); });
    }
    return { card(box) {
      box.insertAdjacentHTML('beforeend', `<div class="card gm-sform"><h3 class="gm-side-h">Cài ứng dụng</h3><p class="note">Mở thẳng từ màn hình chính, chạy toàn màn hình. Sau lần mở đầu có mạng, chơi một mình được cả khi mất mạng.</p><div id="ap-in"></div></div><p class="note">Bản ${esc(SITE.ver)}</p>`);
      paint();
    } };
  })();
  /* ---------- Bảng xếp hạng & Đồng bộ (chỉ web /choi) ---------- */
  // trò được xếp hạng: chiều chọn (mỗi chiều [giá trị, nhãn]) → khóa = các giá trị nối liền, khớp khóa kỷ lục trong G
  const RANKS = () => {
    const L7 = LV7.map(([v, l]) => [String(v), l]), L4 = LV4.map(([v, l]) => [String(v), l]);
    const AB = [['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1'], ['C2', 'C2'], ['C2+', 'C2+'], ['all', 'Trộn']];
    return [
      ['overall', '總', 'Tổng thể', []], ['solo', '鬥', 'Solo', []],
      ['tones', '聲', 'Bắt thanh điệu', [L7]], ['order', '句', 'Xếp câu', [[['all', 'Tất cả']].concat(AB.slice(0, 7))]],
      ['pairs', '對', 'Lật cặp', [[['hz', 'Chữ Hán'], ['nv', 'Nghĩa']], L7]], ['listen', '聽', 'Nghe chọn chữ', [L7]],
      ['parts', '部', 'Ghép bộ thủ', [Object.entries(PMODE)]], ['measure', '量', 'Lượng từ', [L7]],
      ['fill', '填', 'Điền từ', [AB]], ['chain', '接', 'Nối chữ', [L7]],
      ['nums', '數', 'Nghe số', [Object.entries(NUM_KIND), [['1', 'Dễ'], ['2', 'Vừa'], ['3', 'Khó'], ['4', 'Rất khó']]]],
      ['opp', '反', 'Trái nghĩa', [Object.entries(OPP_KIND), L7]],
      ['talk', '話', 'Giao tiếp', [AB]], ['conv', '播', 'Nghe hội thoại', []]
    ];
  };
  const RK = { g: 'overall', sel: {}, p: 'week' };
  /* Xếp hạng tổng thể (v5.10.0, người dùng 2026-12-20 "xếp hạng tính tổng thể như game chuyên nghiệp"):
     máy chủ cộng điểm mọi bảng (đầu bảng 1000 × hệ số cấp, người khác theo tỉ lệ) → bậc hạng theo ngưỡng; Thách đấu = 3 người đầu đã ở Đại Cao thủ. */
  // người dùng 2026-12-21 "tăng điểm tối thiểu với độ khó cao nhất": Đại Cao thủ ≈ đứng đầu phần lớn ~100 bảng
  const TIERS = [[0, 'Đồng', 'r1'], [5000, 'Bạc', 'r2'], [12000, 'Vàng', 'r3'], [25000, 'Bạch kim', 'r4'], [45000, 'Kim cương', 'r5'], [70000, 'Cao thủ', 'r6'], [100000, 'Đại Cao thủ', 'r7']];
  // Thách đấu = 3 người đầu bảng tổng thể VÀ đã ở Đại Cao thủ (người dùng 2026-12-21)
  const tierOf = (pts, rank) => (rank && rank <= 3 && pts >= TIERS[TIERS.length - 1][0] ? [Infinity, 'Thách đấu', 'r8'] : TIERS.filter((t) => pts >= t[0]).pop());
  const tierTag = (pts, rank) => { const t = tierOf(pts, rank); return `<span class="gm-tier ${t[2]}">${t[1]}</span>`; };
  /* Huy hiệu hạng (v5.11.0, /choi; người dùng 2026-12-21): hình nền là huy hiệu bậc của mình (G.bgEm: 'me' | 'off' | 'rN' đã đạt),
     và màn THĂNG HẠNG toàn màn hình khi bậc tổng thể (Mọi lúc) tăng. Hình vẽ ở games/emblem.js. */
  const TIER_ALL = TIERS.concat([[Infinity, 'Thách đấu', 'r8']]);
  const tLv = (r) => +(String(r || 'r1').slice(1)) || 1;
  const tName = (r) => TIER_ALL.find((t) => t[2] === r)[1];
  let emNow = '';
  function emPaint() {
    if (!SITE.solo || !window.Emblem) return;
    const mine = G.tier || 'r1', want = G.bgEm || 'me';
    const r = want === 'off' ? '' : want === 'me' ? mine : tLv(want) <= tLv(mine) ? want : mine;
    /* Sảnh v5.12.0 (người dùng 2026-12-21 "thiết kế lại web cho đẹp, phù hợp với bối cảnh mới"): màu viền, nút, thanh tiến độ theo bậc */
    const P = Emblem.names[r || mine], h = document.documentElement;
    h.classList.add('solo');
    [['lt', P[0][3]], ['md', P[0][2]], ['dk', P[0][1]], ['deep', P[0][0]], ['hi', P[0][4]], ['gm', P[1][1]], ['gl', P[1][0]]].forEach(([k, v]) => h.style.setProperty('--tier-' + k, v));
    if (r === emNow) return;
    emNow = r; const old = $('.em-bg'); if (old) old.remove();
    if (r) document.body.insertAdjacentHTML('afterbegin', Emblem.bg(r));
  }
  /* Sảnh trên máy tính (người dùng 2026-12-22 "tối ưu không gian, màn hình chính riêng cho máy tính"): ba cột,
     trái = thẻ người chơi, Đấu trực tiếp, chỉ số; giữa = trò nổi bật + các trò; phải = Xếp hạng, Top tuần chỉ hiện khi bấm (G.homeTop).
     v5.17.0: trò nổi bật, tấm màn bắt đầu, chuyển trang ở games/lobby.js. */
  function homeTop() {
    const tt = $('#lb-tt');
    if (tt) tt.addEventListener('click', () => { sfx('tap'); G.homeTop = !G.homeTop; saveG(); tt.setAttribute('aria-expanded', String(G.homeTop)); $('#lb-fold').inert = !G.homeTop; if (G.homeTop) loadTop(); });
    if (G.homeTop) loadTop();
  }
  function loadTop() {
    const box = $('#lb-top'); if (!box) return;
    Rank.overall('week').then((j) => {
      const el = $('#lb-top'); if (!el) return;
      const rows = (j.top || []).slice(0, 8);
      const row = (r, i) => `<div class="gm-brow gm-orow${r.me ? ' me' : ''}"><span class="gm-bn">${i}</span><span class="gm-bname">${esc(r.name)}</span><b class="gm-bs">${fmtN(r.pts)}</b></div>`;
      let h = rows.map((r, i) => row(r, i + 1)).join('');
      if (j.mine && !rows.some((r) => r.me)) h += `<div class="gm-bgap">…</div>${row({ name: Rank.me().name, pts: j.mine.pts, me: true }, j.mine.rank)}`;
      el.innerHTML = h || '<p class="note">Tuần này chưa ai có điểm. Chơi một ván để đứng đầu!</p>';
    }).catch(() => { const el = $('#lb-top'); if (el) el.innerHTML = '<p class="note">Chưa tải được bảng.</p>'; });
  }
  // phần đường đã đi tới bậc kế, 0–100; chân trời ở sảnh sáng theo số này
  function tierPc() {
    const pts = G.tierPts || 0, nx = TIERS.find((x) => x[0] > pts), cur = TIERS.filter((x) => pts >= x[0]).pop();
    return G.tier === 'r8' || !nx ? 100 : Math.round(((pts - cur[0]) / (nx[0] - cur[0])) * 100);
  }
  function heroHtml() {
    const r = G.tier || 'r1', me = Rank.me(), pts = G.tierPts || 0, nx = TIERS.find((x) => x[0] > pts), pc = tierPc();
    return `<div class="lb-em">${window.Emblem ? Emblem.svg(r, { id: 'hero' }) : ''}</div>
      <div class="lb-who"><small>Người chơi</small><b class="lb-name">${esc(me.name || 'Khách')}</b>
        <div class="lb-tierrow"><span class="gm-tier ${r}">${esc(tName(r))}</span>${G.tierRank ? `<span class="note">Hạng ${G.tierRank}</span>` : ''}</div>
        <div class="lb-bar" role="progressbar" aria-label="Đường lên bậc kế" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div>
        <span class="note">${!Rank.on() ? 'Chưa nối máy chủ xếp hạng' : `${fmtN(pts)} điểm${r === 'r8' ? ' · nhóm 3 người đầu' : nx ? ` · còn ${fmtN(nx[0] - pts)} lên ${esc(nx[1])}` : ' · vào top 3 để Thách đấu'}`}</span></div>
      <a class="lb-edit" href="#/sync" aria-label="Hồ sơ và đồng bộ">${ic('next')}</a>`;
  }
  /* Biểu đồ mạng nhện 6 kỹ năng (người dùng 2026-12-21 "phân tích mạng nhện có ghi chỉ số, điểm như game").
     Tính từ kỷ lục trên máy: mỗi trò ra 0–100 (điểm kỷ lục so với mốc, nhân theo cấp đã chơi: cấp thấp nhất ×0,55 … cao nhất ×1),
     mỗi kỹ năng là trung bình các trò của nó; trò chưa chơi tính 0. */
  const MAXLV = { tones: 7, opp: 7, listen: 7, chain: 7, pairs: 7, measure: 7, nums: 4, parts: 7 };
  const SKILLS = [['聽', 'Nghe', ['listen', 'nums', 'conv', 'pairsL']], ['聲', 'Thanh điệu', ['tones']], ['詞', 'Từ vựng', ['opp', 'pairs', 'chain', 'measure']],
    ['法', 'Ngữ pháp', ['fill', 'order']], ['字', 'Chữ Hán', ['parts', 'rad']], ['話', 'Giao tiếp', ['talk']]];
  function lvFrac(game, key) {
    const m = /(A1|A2|B1|B2|C1|C2\+|C2|all|\d+)$/.exec(String(key == null ? '' : key)); if (!m) return 0.5;
    const v = m[1];
    if (v === 'all') return 0.6;
    if (/^[ABC]/.test(v)) return (TOC.indexOf(v) - 1) / 6;   // A1 … C2+ = 1 … 7, cùng thang với trò cấp số
    const mx = MAXLV[game] || 7; return Math.max(0, Math.min(1, (+v - 1) / (mx - 1)));
  }
  const prBest = (now) => Object.fromEntries(Object.entries(G.pairs.best).filter(([k]) => /^(hz|nv)/.test(k) === now));
  function gameRating(g) {
    const C = (x) => Math.max(0, Math.min(100, Math.round(x)));
    const bestOf = (obj, target, low) => Math.max(0, ...Object.entries(obj || {}).map(([k, v]) => {
      if (!(v > 0)) return 0;
      const raw = low ? (target / v) * 100 : (v / target) * 100;
      return Math.min(100, raw) * (0.55 + 0.45 * lvFrac(g, k));
    }));
    const S = G[g] || {};
    switch (g) {
      case 'tones': return C(bestOf(S.bl, 400));
      case 'order': return C(bestOf(S.bl, 20));
      case 'parts': return C(Math.max(((S.best || 0) / 15) * 100, bestOf(S.bm, 15)));
      // Lật cặp: ván nghe (hz, nv) mốc 30 giây; kỷ lục kiểu cũ (vi, py) giữ mốc 40 giây, chỉ tính cho Từ vựng
      case 'pairs': return Math.max(gameRating('pairsL'), C(bestOf(prBest(false), 40000, true)));
      case 'pairsL': return C(bestOf(prBest(true), 30000, true));
      case 'conv': return C((((S.best || {}).all || 190) - 190) / (655 - 190) * 100);   // C2 của phần nghe là 655
      case 'rad': return C((radKnown(radList('all')) / 214) * 100);
      // truyện Phố Nguyệt Hà cũng là Giao tiếp: đọc xong 5 chương được 35, 20 chương 71, 40 chương 100
      case 'talk': return C(Math.max(bestOf(S.best, 350), SITE.talk2 ? Math.sqrt(Object.values(SV.ends).filter((e) => e.length).length / 40) * 100 : 0));
      default: return C(bestOf(S.best, 350));
    }
  }
  // Nghe hội thoại, Lật cặp chỉ góp vào kỹ năng Nghe khi đã chơi, để chỉ số đang có không tụt vì có trò mới
  const played = (g) => (g === 'conv' ? (G.conv.best || {}).all : g === 'pairsL' ? Object.keys(prBest(true)).length : true);
  function skillStats() { return SKILLS.map(([zh, name, all]) => { const gs = all.filter(played); return [zh, name, Math.round(gs.reduce((a, g) => a + gameRating(g), 0) / gs.length)]; }); }
  function radarSvg(st) {
    const n = st.length, R = 86, cx = 150, cy = 128, pt = (i, r) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
    const ring = (k) => st.map((_, i) => pt(i, (R * k) / 5).map((v) => v.toFixed(1)).join(',')).join(' ');
    const poly = st.map(([, , v], i) => pt(i, (R * Math.max(4, v)) / 100).map((x) => x.toFixed(1)).join(',')).join(' ');
    const lab = st.map(([zh, name, v], i) => {
      const [x, y] = pt(i, R + 26), anc = Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end';
      return `<text x="${x.toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="${anc}" class="rd-l" font-size="13"><tspan class="zh" font-size="15">${zh}</tspan> ${esc(name)}</text>
        <text x="${x.toFixed(1)}" y="${(y + 16).toFixed(1)}" text-anchor="${anc}" class="rd-v" font-size="18">${v}</text>`;
    }).join('');
    return `<svg class="rd-svg" viewBox="-38 0 376 262" role="img" aria-label="${esc(st.map(([, n2, v]) => n2 + ' ' + v).join(', '))}">
      ${[1, 2, 3, 4, 5].map((k) => `<polygon points="${ring(k)}" class="rd-ring${k === 5 ? ' out' : ''}"/>`).join('')}
      ${st.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rd-axis"/>`; }).join('')}
      <polygon points="${poly}" class="rd-area"/>
      ${st.map(([, , v], i) => { const [x, y] = pt(i, (R * Math.max(4, v)) / 100); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" class="rd-dot"/>`; }).join('')}
      ${lab}</svg>`;
  }
  function statsCard() {
    const st = skillStats(), avg = Math.round(st.reduce((a, x) => a + x[2], 0) / st.length), top = st.slice().sort((a, b) => b[2] - a[2]), low = top[top.length - 1];
    return `<section class="card lb-stats"><div class="lb-sh"><h2 class="lb-h">Chỉ số</h2><div class="lb-pow"><small>Trình độ TOCFL</small><b>${abAll() || 'Chưa đo'}</b></div></div>
      <a class="lb-toc ab-go" href="#/level" aria-label="Xem trang Trình độ">${['l', 'r'].map((k) => `<span>${AB_NAME[k][0]} ${AB_NAME[k][1]} ${abShort(k)}${k === 'r' ? ic('next') : ''}</span>`).join('')}</a>
      ${radarSvg(st)}
      <p class="note lb-tip">${avg ? `<span>Mạnh nhất: <b>${esc(top[0][1])}</b> ${top[0][2]}</span> <span>Thấp nhất: <b>${esc(low[1])}</b> ${low[2]}</span>` : 'Chơi vài ván để biểu đồ hiện chỉ số của bạn.'}</p>
      ${weakBtn()}</section>`;
  }
  function paintHero() { const el = $('#lb-hero'); if (el) { el.innerHTML = heroHtml(); Lobby.sun(tierPc()); } }
  function tierSet(m) {
    if (!m) return;
    const t = tierOf(m.pts, m.rank)[2], was = G.tier;
    if (G.tierPts !== m.pts || G.tierRank !== m.rank) { G.tierPts = m.pts; G.tierRank = m.rank; saveG(); if (/^#?\/?$/.test(location.hash)) paintHero(); }
    if (t === was) return;
    G.tier = t; saveG(); emPaint();
    if (was && tLv(t) > tLv(was)) promo(t, was);
  }
  let tierBusy = false;
  function tierCheck() {
    if (!Rank.on() || !Rank.me().code || tierBusy) return;
    tierBusy = true;
    Rank.overall('all').then((j) => tierSet(j.mine)).catch(() => {}).finally(() => { tierBusy = false; });
  }
  function promo(r, was) {
    if (!window.Emblem) return;
    const old = $('#em-promo'); if (old) old.remove();
    const from = was && tLv(was) < tLv(r) ? was : 'r' + Math.max(1, tLv(r) - 1);
    document.body.insertAdjacentHTML('beforeend', `<div class="em-promo ${r}" id="em-promo" role="dialog" aria-label="Thăng hạng ${esc(tName(r))}">
      ${SITE.solo ? Lobby.dawn('low') : ''}<div class="em-pr-rays"></div><div class="em-pr-flash"></div>
      <div class="em-pr-old">${Emblem.svg(from, { id: 'po' })}</div>
      <div class="em-pr-new">${Emblem.svg(r, { id: 'pn' })}</div>
      <div class="em-pr-txt"><small>THĂNG HẠNG</small><b class="gm-tier big ${r}">${esc(tName(r))}</b></div>
      <button class="btn primary em-pr-go" id="em-pr-go">Tiếp tục</button></div>`);
    const el = $('#em-promo');
    setTimeout(() => sfx('promo'), 900);
    const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 350); };
    el.addEventListener('click', close);
  }
  const fmtN = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const fmtScore = (g, v) => (g === 'pairs' ? fmtT(v) : String(v));
  function viewRank() {
    // người dùng 2026-12-21: "xếp hạng chỉ nên tính tổng thể các điểm của các trò chơi" → trang chỉ còn Tổng thể (và Solo); bảng từng trò vẫn được máy chủ giữ để tính tổng
    const list = RANKS().filter((x) => x[0] === 'overall' || x[0] === 'solo'), def = list.find((x) => x[0] === RK.g) || list[0];
    const [g, , name, dims] = def;
    // mặc định: mục bạn đang chọn ở màn bắt đầu của trò đó
    const S = G[g] || {}, CUR = { tones: [S.lv], order: [S.lv], pairs: [S.mode, S.lv], parts: [S.mode], nums: [S.kind, S.lv], opp: [S.kind, S.lv] }[g] || [S.lv];
    const sel = (RK.sel[g] = RK.sel[g] || dims.map((d, i) => (d.some(([v]) => v === String(CUR[i])) ? String(CUR[i]) : d[Math.min(1, d.length - 1)][0])));
    const key = sel.join(''), wk = G.week && G.week.w === weekNo() ? G.week.b[g + '|' + key] : null;
    const allBest = g === 'parts' ? ((G.parts.bm || {})[key]) : g === 'tones' || g === 'order' ? null : ((G[g] || {}).best || {})[key];
    const myLocal = RK.p === 'week' ? wk : allBest;
    app.innerHTML = `${back('#/', 'Trò chơi')}
      <div class="pg pg-rank"><div class="pg-side"><h1>Bảng xếp hạng</h1>
      <div class="card gm-mine" id="rk-mine" hidden></div>
      <div class="gm-opt"><div class="gm-picks" id="rk-g">${list.map(([id, zh, nm]) => `<button class="gm-pick${id === g ? ' on' : ''}" data-v="${id}"><span class="zh">${zh}</span> ${esc(nm)}</button>`).join('')}</div></div>
      ${dims.map((d, i) => d.length > 1 ? `<div class="gm-opt"><div class="gm-opt-l">${i === 0 && dims.length > 1 ? 'Loại' : 'Cấp'}</div><div class="gm-picks" data-d="${i}">${d.map(([v, l]) => `<button class="gm-pick${v === sel[i] ? ' on' : ''}" data-v="${v}">${esc(l)}</button>`).join('')}</div></div>` : '').join('')}
      <div class="gm-opt"${g === 'solo' ? ' hidden' : ''}><div class="gm-picks" id="rk-p">${[['week', 'Tuần này'], ['all', 'Mọi lúc']].map(([v, l]) => `<button class="gm-pick${v === RK.p ? ' on' : ''}" data-v="${v}">${l}</button>`).join('')}</div></div>
      </div><div class="card gm-board" id="rk-list"><p class="note">${Rank.on() ? 'Đang tải…' : ''}</p></div>
      <div class="pg-foot"><p class="note">${g === 'solo' ? 'Điểm solo kiểu Elo: ai cũng bắt đầu 1.000. Thắng được cộng, thua bị trừ đúng số đó; thắng người mạnh hơn được nhiều hơn (tối đa 32). Chơi ở trang Đấu trực tiếp.' : RK.p === 'week' ? 'Bảng tuần tính lại từ 0 giờ sáng thứ Hai (giờ Đài Loan).' : 'Điểm cao nhất từ trước tới nay.'} ${g === 'pairs' ? 'Lật cặp: thời gian ít hơn đứng trên.' : ''}</p>
      ${g === 'overall' ? `<details class="gm-how"><summary>Cách tính điểm tổng</summary><p class="note gm-note">Mỗi trò, mỗi cấp là một bảng. Người đứng đầu bảng được 1.000 điểm, người khác được theo tỉ lệ so với người đầu (Lật cặp: so thời gian). Cấp càng cao càng nhân nhiều: A1 ×1, A2 ×1,2, B1 ×1,4, B2 ×1,6, C1 ×1,8, C2 ×2, C2+ ×2,2; Trộn và Ghép bộ thủ ×1,3. Cộng mọi bảng là điểm xếp hạng. Bậc: ${TIERS.map((t) => t[1] + ' ' + fmtN(t[0])).join(' · ')} · Thách đấu: 3 người đầu trong số các Đại Cao thủ.</p></details>` : ''}</div></div>`;
    const pick = (box, fn) => box && box.addEventListener('click', (e) => { const b = e.target.closest('.gm-pick'); if (b) { sfx('tap'); fn(b.dataset.v); viewRank(); } });
    pick($('#rk-g'), (v) => { RK.g = v; });
    pick($('#rk-p'), (v) => { RK.p = v; });
    $$('[data-d]').forEach((box) => pick(box, (v) => { sel[+box.dataset.d] = v; }));
    const box = $('#rk-list');
    if (g === 'overall') { overallList(box); return; }
    if (g === 'solo') { soloList(box); return; }
    const row = (r, i, me) => `<div class="gm-brow${me ? ' me' : ''}"><span class="gm-bn">${i}</span><span class="gm-bname">${esc(r.name)}</span><b class="gm-bs">${esc(fmtScore(g, r.score))}</b></div>`;
    if (!Rank.on()) {
      box.innerHTML = `${myLocal != null ? row({ name: Rank.me().name, score: myLocal }, '–', true) : '<p class="note">Bạn chưa có điểm ở mục này.</p>'}
        <p class="note">Bảng xếp hạng online sẽ mở khi máy chủ được nối. Hiện chỉ có điểm của bạn trên máy này.</p>`;
      return;
    }
    Rank.top(g, key, RK.p).then((j) => {
      if (!$('#rk-list') || RK.g !== g || sel.join('') !== key) return;
      const rows = j.top || [];
      let h = rows.map((r, i) => row(r, i + 1, r.me)).join('');
      if (j.mine && !rows.some((r) => r.me)) h += `<div class="gm-bgap">…</div>${row({ name: Rank.me().name, score: j.mine.score }, j.mine.rank, true)}`;
      box.innerHTML = h || `<p class="note">Chưa ai có điểm ở mục này${RK.p === 'week' ? ' trong tuần' : ''}. Chơi một ván để đứng đầu bảng!</p>`;
    }).catch((e) => { if ($('#rk-list')) box.innerHTML = `<p class="note">Không tải được bảng: ${esc(e.message)}.</p>`; });
  }
  /* Ba người đầu đứng trên chân trời, hạng càng cao mặt trời càng cao; từ hạng 4 xuống là danh sách */
  function podium(rows, sub, val) {
    if (rows.length < 3) return { top: '', from: 0 };
    return { from: 3, top: `<div class="pd">${[1, 0, 2].map((i) => { const x = rows[i]; return `<div class="pd-p p${i + 1}${x.me ? ' me' : ''}"><i>${i + 1}</i><b>${esc(x.name)}</b>${sub(x, i + 1)}<strong>${val(x)}</strong></div>`; }).join('')}</div>` };
  }
  /* Bảng hiện liền theo trang, không chờ mạng (2.36.2): vẽ ngay bảng lưu lần trước, có số mới thì thay tại chỗ, giống hệt thì không vẽ lại.
     Chưa có bảng lưu (lần đầu, tuần mới): vẽ khung chờ bằng chính mẫu thật với số giả nên dữ liệu về không xô trang.
     draw(j) trả { list, mine } là HTML của #rk-list và #rk-mine. */
  const BANG = NS + '.bang';
  function liveBoard(k, load, draw, fake, got) {
    const box = $('#rk-list'), mb = $('#rk-mine'), pg = box.closest('.pg-rank');
    const was = readJSON(BANG, {})[k], old = was && (k !== 'week' || was.w === weekNo()) ? was.j : null;
    let shown = '';
    const put = (j, wait) => {
      const h = draw(j), sig = h.list + h.mine; if (sig === shown && !wait) return;
      shown = wait ? '' : sig;
      const first = !wait && pg.classList.contains('sk');
      pg.classList.toggle('sk', !!wait); if (first) pg.classList.add('sk-in');
      [[box, h.list], [mb, h.mine]].forEach(([el, x]) => { el.innerHTML = x; el.hidden = false; el.setAttribute('aria-hidden', String(!!wait)); });
    };
    if (old) put(old); else put(fake, true);
    load().then((j) => {
      const all = readJSON(BANG, {}); all[k] = { w: weekNo(), j }; ls.set(BANG, JSON.stringify(all));
      if (box.isConnected) put(j);
      if (got) got(j);
    }).catch((e) => {
      if (!box.isConnected) return;
      if (old) { pg.querySelector('.pg-foot').insertAdjacentHTML('beforeend', '<p class="note">Chưa tải được số mới, đang hiện bảng lưu lần trước.</p>'); return; }
      pg.classList.remove('sk'); mb.hidden = true; box.removeAttribute('aria-hidden');
      box.innerHTML = `<p class="note">Không tải được bảng: ${esc(e.message)}.</p>`;
    });
  }
  const fakeRows = (o) => [1, 2, 3, 4, 5].map((i) => Object.assign({ name: 'Người chơi', me: i === 1 }, o));
  function soloList(box) {
    if (!Rank.on()) { box.innerHTML = '<p class="note">Bảng solo cần máy chủ xếp hạng.</p>'; return; }
    const wl = (r) => `${r.w}T ${r.l}B${r.d ? ' ' + r.d + 'H' : ''}`, zero = { r: 1000, w: 0, l: 0, d: 0 };
    liveBoard('solo', () => Rank.ready().then(() => Rank.call('/api/elo')), (j) => {
      const row = (r, i) => `<div class="gm-brow${r.me ? ' me' : ''}"><span class="gm-bn">${i}</span><span class="gm-bname">${esc(r.name)} <span class="note">${wl(r)}</span></span><b class="gm-bs">${fmtN(r.r)}</b></div>`;
      const rows = j.top || [], m = j.mine || zero;
      const pd = podium(rows, (r) => `<small>${wl(r)}</small>`, (r) => fmtN(r.r));
      let h = pd.top + rows.slice(pd.from).map((r, i) => row(r, i + 1 + pd.from)).join('');
      if (m.rank && !rows.some((r) => r.me)) h += `<div class="gm-bgap">…</div>${row(Object.assign({ name: Rank.me().name, me: true }, m), m.rank)}`;
      return { list: h || '<p class="note">Chưa ai đấu solo. Vào Đấu trực tiếp để mở màn!</p>',
        mine: `<div class="pg-me solo"><div><b class="lb-name">${esc(Rank.me().name)}</b><div class="note">${m.rank ? 'Hạng solo ' + m.rank : 'Chưa có trận solo'}</div><strong class="pg-pts">${fmtN(m.r)}</strong>
        <div class="pg-rec"><span><b>${m.w}</b> thắng</span><span><b>${m.l}</b> thua</span><span><b>${m.d}</b> hòa</span></div><a class="btn" href="#/duel">Đấu trực tiếp</a></div></div>` };
    }, { top: fakeRows(zero), mine: zero });
  }
  function overallList(box) {
    const p = RK.p;
    if (!Rank.on()) { box.innerHTML = '<p class="note">Bảng tổng thể cần máy chủ xếp hạng.</p>'; return; }
    const mineHtml = (m) => {
      const who = `<b class="lb-name">${esc(Rank.me().name)}</b>`;
      // chưa có điểm: cùng khuôn với thẻ có điểm, để thẻ không đổi chiều cao
      if (!m) return `<div class="pg-me"><div class="lb-em">${Emblem.svg('r1', { id: 'mine' })}</div><div>${who}<div class="lb-tierrow"><span class="note">Chưa có hạng</span></div>
          <strong class="pg-pts">0</strong><div class="lb-bar"></div><div class="note">Chưa có điểm. Chơi một ván để vào bảng.</div></div></div>`;
      const t = tierOf(m.pts, m.rank), nx = TIERS.find((x) => x[0] > m.pts);
      const lo = TIERS.filter((x) => x[0] <= m.pts).pop()[0], pc = nx ? Math.round(((m.pts - lo) / (nx[0] - lo)) * 100) : 100;
      return `<div class="pg-me"><div class="lb-em">${Emblem.svg(t[2], { id: 'mine' })}</div><div>${who}<div class="lb-tierrow"><span class="gm-tier ${t[2]}">${t[1]}</span><span class="note">Hạng ${m.rank}</span></div>
          <strong class="pg-pts">${fmtN(m.pts)}</strong><div class="lb-bar"><i style="width:${pc}%"></i></div><div class="note">${t[2] === 'r8' ? 'Bạn đang ở nhóm 3 người đầu.' : nx ? 'Còn ' + fmtN(nx[0] - m.pts) + ' điểm lên ' + nx[1] + '.' : 'Bậc cao nhất, vào top 3 để thành Thách đấu.'} Có điểm ở ${m.boards} bảng.</div></div></div>`;
    };
    // khung chờ mượn điểm đã biết của người chơi để huy hiệu, bậc và số dòng đúng ngay từ đầu
    const known = G.tierPts ? { pts: G.tierPts, rank: G.tierRank || 99, boards: 10 } : null;
    liveBoard(p, () => Rank.overall(p), (j) => {
      const row = (r, i) => `<div class="gm-brow gm-orow${r.me ? ' me' : ''}"><span class="gm-bn">${i}</span><span class="gm-bname">${esc(r.name)} ${tierTag(r.pts, i)}</span><b class="gm-bs">${fmtN(r.pts)}</b></div>`;
      const rows = j.top || [], pd = podium(rows, (r, i) => tierTag(r.pts, i), (r) => fmtN(r.pts));
      let h = pd.top + rows.slice(pd.from).map((r, i) => row(r, i + 1 + pd.from)).join('');
      if (j.mine && !rows.some((r) => r.me)) h += `<div class="gm-bgap">…</div>${row({ name: Rank.me().name, pts: j.mine.pts, me: true }, j.mine.rank)}`;
      return { list: h || `<p class="note">Chưa ai có điểm${p === 'week' ? ' trong tuần' : ''}. Chơi một ván để đứng đầu!</p>`, mine: mineHtml(j.mine) };
    }, { top: fakeRows({ pts: 1000 }), mine: known }, (j) => { if (p === 'all') tierSet(j.mine); });
  }
  /* Thu phóng màn hình, cỡ chữ (người dùng 2026-12-22), games/view.js. Chữ đổi ngay khi kéo; cả màn hình thì đổi lúc thả tay,
     vì thanh trượt cũng to nhỏ theo và sẽ chạy khỏi ngón tay. Trong lúc kéo, câu mẫu cho thấy trước. */
  const SIZES = [['z', 'Thu phóng'], ['t', 'Cỡ chữ']], hasView = typeof View !== 'undefined';
  const sizeCard = () => !hasView ? '' : `<div class="card gm-sform vw"><h3 class="gm-side-h">Màn hình</h3>
        ${SIZES.map(([k, l]) => `<div class="vw-r"><label for="vw-${k}">${l}</label><output id="vw-${k}-o" for="vw-${k}">${View.get(k)}%</output>
          <input type="range" id="vw-${k}" data-k="${k}" min="${View.LIM[k][0]}" max="${View.LIM[k][1]}" step="5" value="${View.get(k)}"></div>`).join('')}
        <div class="vw-s"><div id="vw-s"><b class="zh" lang="zh-Hant">我們一起去喝茶吧！</b><span class="py">Wǒmen yìqǐ qù hē chá ba!</span><span>Mình cùng đi uống trà nha!</span></div></div>
        <div class="gm-srow"><p class="note">Chỉ đổi trên máy này.</p><button class="btn" id="vw-0">Về 100%</button></div></div>`;
  function sizeWire() {
    if (!hasView) return;
    const box = $('.vw'), zero = $('#vw-0'), at = (k) => $('#vw-' + k);
    const paint = () => { SIZES.forEach(([k]) => { const i = at(k), v = +i.value; $(`#vw-${k}-o`).textContent = v + '%'; i.style.setProperty('--at', (v - i.min) / (i.max - i.min)); }); $('#vw-s').style.zoom = at('z').value / View.get('z'); zero.disabled = SIZES.every(([k]) => +at(k).value === 100); };
    const apply = (k) => { if (View.set(k, at(k).value)) { sessionStorage.setItem('choi.vw', k); location.reload(); } else paint(); };
    box.addEventListener('input', (e) => { if (e.target.dataset.k === 't') apply('t'); else paint(); });
    box.addEventListener('change', (e) => { if (e.target.dataset.k === 'z') apply('z'); });
    zero.addEventListener('click', () => { sfx('tap'); SIZES.forEach(([k]) => { at(k).value = 100; apply(k); }); });
    paint();
    const was = sessionStorage.getItem('choi.vw'); sessionStorage.removeItem('choi.vw');   // vừa tải lại vì đổi thu phóng: về đúng thanh trượt
    if (was) { box.scrollIntoView({ block: 'center' }); at(was).focus({ preventScroll: true }); }
  }
  function viewSync() {
    const m = Rank.me(), on = Rank.on();
    const code = m.code ? m.code.replace(/^(.{5})/, '$1-') : '';
    app.innerHTML = `${back('#/', 'Trò chơi')}
      <div class="pg pg-me-page"><section class="card pg-id">${heroHtml().replace(/<a class="lb-edit"[^]*?<\/a>/, '')}</section><div class="gm-syncp">
      <div class="card gm-sform"><h3 class="gm-side-h">Trình độ TOCFL</h3><p class="ab-two">${['l', 'r'].map((k) => `<span>${AB_NAME[k][0]} ${AB_NAME[k][1]} ${abShort(k)}</span>`).join('')}</p><a class="btn" href="#/level">Xem trình độ</a></div>
      ${MC ? '<div class="card gm-sform"><h3 class="gm-side-h">Thử nói bằng micro</h3><p class="note">Bản thử: nói vài câu tiếng Trung, coi máy của bạn nghe ra chữ gì.</p><a class="btn" href="#/mic">Mở trang thử</a></div>' : ''}
      ${sizeCard()}<div class="card gm-sform"><h3 class="gm-side-h">Khi trả lời sai</h3>
        <p class="note">Chạm lại đáp án đúng giúp nhớ lâu hơn. Áp dụng cho các trò chọn đáp án.</p>
        <div class="gm-picks" id="rt-pick">${[[1, 'Chạm lại đáp án đúng'], [0, 'Dùng nút Câu tiếp']].map(([v, l]) => `<button class="gm-pick${retapOn() === !!v ? ' on' : ''}" data-v="${v}" aria-pressed="${retapOn() === !!v}">${l}</button>`).join('')}</div></div>
      <div class="card gm-sform"><h3 class="gm-side-h">Tên hiện trên bảng xếp hạng</h3>
        <p class="note">Chỉ là biệt danh. Đừng dùng tên thật, số điện thoại hay email.</p>
        <div class="gm-srow"><input id="sy-name" maxlength="16" value="${esc(m.name)}" autocomplete="off"><button class="btn primary" id="sy-save">Lưu tên</button></div>
        <p class="note" id="sy-rn">Mỗi tháng chỉ đổi tên được 1 lần.</p>
        <p class="note" id="sy-nmsg"></p></div>
      <div class="card gm-sform"><h3 class="gm-side-h">Mã khôi phục</h3>
        ${!on ? '<p class="note">Máy chủ chưa được nối nên tiến trình chỉ lưu trên máy này.</p>'
          : code ? `<p class="note">Giữ mã này để mở lại tiến trình và điểm xếp hạng trên máy khác. Ai có mã là dùng được tên của bạn, nên đừng chia sẻ.</p>
            <div class="gm-srow"><code class="gm-code" id="sy-code" data-c="${esc(code)}">•••••-•••••</code><button class="btn" id="sy-show">Hiện</button><button class="btn" id="sy-copy">Chép</button></div>`
            : '<p class="note">Máy này chưa có mã. Mã sẽ được tạo khi bạn chơi ván đầu tiên.</p>'}
        ${on ? `<h3 class="gm-side-h">Dùng tiến trình từ máy khác</h3><p class="note">Nhập mã khôi phục của máy kia. Kỷ lục và truyện Giao tiếp của hai máy sẽ được gộp lại.</p>
          <div class="gm-srow"><input id="sy-in" maxlength="11" placeholder="ABCDE-FGHJK" autocomplete="off" autocapitalize="characters"><button class="btn primary" id="sy-go">Dùng mã này</button></div>` : ''}
        <p class="note" id="sy-msg"><span id="gm-sync"></span></p></div>
      <div class="card gm-sform"><h3 class="gm-side-h">Biểu tượng mạng</h3>
        <p class="note">Hình hiện ở ô Mạng khi chơi.</p>
        <div class="lf-pick" id="lf-pick">${LIFE_NAMES.map(([v, l]) => `<button data-v="${v}"${lifeOpen(v) ? '' : ' disabled'} class="${lifeIco() === v ? 'on' : ''}" aria-pressed="${lifeIco() === v}"><span class="gm-lives lf-${v}"><i class="on">${LIFE_ICON[v][0]}</i><i class="on">${LIFE_ICON[v][0]}</i><i>${LIFE_ICON[v][1]}</i></span><span>${l}</span>${lifeOpen(v) ? '' : `<small>Chuỗi ${DY.giftDays(v)} ngày</small>`}</button>`).join('')}</div></div>
      ${window.Emblem ? `<div class="card gm-sform"><h3 class="gm-side-h">Hình nền huy hiệu hạng</h3>
        <p class="note">Bậc của bạn: <span class="gm-tier ${G.tier || 'r1'}">${esc(tName(G.tier || 'r1'))}</span>. Bậc càng cao, huy hiệu càng nhiều chi tiết và hiệu ứng. Chọn được các bậc đã đạt.</p>
        <div class="gm-picks" id="em-mode">${[['me', 'Theo bậc của tôi'], ['off', 'Tắt']].map(([v, l]) => `<button class="gm-pick${(G.bgEm || 'me') === v ? ' on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>
        <div class="em-pick" id="em-pick">${TIER_ALL.map((t) => `<button data-v="${t[2]}"${tLv(t[2]) > tLv(G.tier) ? ' disabled' : ''} class="${G.bgEm === t[2] ? 'on' : ''}">${Emblem.svg(t[2], { id: 'k' })}<span>${esc(t[1])}</span></button>`).join('')}</div>
        <button class="btn" id="em-try">Xem thử màn thăng hạng</button></div>` : ''}</div></div>`;
    footNote(); sizeWire();
    $('#rt-pick').addEventListener('click', (e) => {
      const x = e.target.closest('[data-v]'); if (!x) return; sfx('tap'); G.retap = x.dataset.v === '1'; saveG();
      $$('#rt-pick button').forEach((b) => { b.classList.toggle('on', b === x); b.setAttribute('aria-pressed', String(b === x)); });
    });
    $('#lf-pick').addEventListener('click', (e) => {
      const x = e.target.closest('[data-v]'); if (!x || x.disabled) return; sfx('tap'); G.lifeIcon = x.dataset.v; saveG();
      document.querySelectorAll('#lf-pick button').forEach((b) => { const on = b === x; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      const l = x.querySelectorAll('.gm-lives i')[1]; if (l) { l.classList.remove('lost'); void l.offsetWidth; l.classList.add('lost'); }   // xem thử hiệu ứng mất mạng
    });
    if ($('#em-pick')) {
      const setEm = (v) => { G.bgEm = v; saveG(); emPaint(); document.querySelectorAll('#em-mode .gm-pick, #em-pick button').forEach((x) => x.classList.toggle('on', x.dataset.v === v)); };
      $('#em-mode').addEventListener('click', (e) => { const x = e.target.closest('[data-v]'); if (x) { sfx('tap'); setEm(x.dataset.v); } });
      $('#em-pick').addEventListener('click', (e) => { const x = e.target.closest('[data-v]'); if (x && !x.disabled) { sfx('tap'); setEm(x.dataset.v); } });
      $('#em-try').addEventListener('click', (e) => { e.preventDefault(); promo(G.tier && G.tier !== 'r1' ? G.tier : 'r2'); });
    }
    if (SITE.solo) App.card($('.gm-syncp'));
    const nmsg = $('#sy-nmsg'), msg = $('#sy-msg');
    /* đổi tên 1 lần / 30 ngày (người dùng 2026-12-21): máy chủ quyết định, máy chỉ hiện ngày đổi được tiếp */
    const rnPaint = () => {
      const nx = Rank.me().nextRename || 0, lock = on && nx > Date.now(), el = $('#sy-rn'); if (!el) return;
      $('#sy-name').disabled = lock; $('#sy-save').disabled = lock;
      if (lock) { const d = new Date(nx); el.textContent = `Bạn vừa đổi tên. Đổi tiếp được từ ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}.`; }
      else el.textContent = 'Mỗi tháng chỉ đổi tên được 1 lần.';
    };
    rnPaint();
    if (on && m.code) Rank.call('/api/me').then((j) => { const mm = Rank.me(); mm.nextRename = j.nextRename || 0; if (j.name) mm.name = j.name; Rank.setMe(mm); rnPaint(); }).catch(() => {});
    $('#sy-save').addEventListener('click', async () => {
      const v = $('#sy-name').value.trim().replace(/\s+/g, ' ');
      if (v.length < 2) { nmsg.textContent = 'Tên cần ít nhất 2 ký tự.'; return; }
      if (!on) { const mm = Rank.me(); mm.name = v; Rank.setMe(mm); nmsg.textContent = 'Đã lưu.'; return; }
      nmsg.textContent = 'Đang lưu…';
      try { const n = await Rank.rename(v); $('#sy-name').value = n; nmsg.textContent = 'Đã lưu.'; } catch (e) { nmsg.textContent = e.message + '.'; }
      rnPaint();
    });
    const cEl = $('#sy-code');
    if (cEl) {
      $('#sy-show').addEventListener('click', (e) => { const hid = cEl.textContent.startsWith('•'); cEl.textContent = hid ? cEl.dataset.c : '•••••-•••••'; e.target.textContent = hid ? 'Ẩn' : 'Hiện'; });
      $('#sy-copy').addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(cEl.dataset.c) : Promise.reject()).then(() => { msg.textContent = 'Đã chép mã.'; }, () => { cEl.textContent = cEl.dataset.c; }); });
    }
    const go = $('#sy-go');
    if (go) go.addEventListener('click', async () => {
      msg.textContent = 'Đang kiểm tra mã…';
      try {
        const n = await Rank.restore($('#sy-in').value);
        msg.textContent = 'Đã nối với ' + n + '. Đang gộp tiến trình…';
        await Sync.now(); Sync.start();
        viewSync(); $('#sy-msg').textContent = 'Xong. Máy này giờ dùng chung tiến trình với ' + n + '.';
      } catch (e) { msg.textContent = e.message; }
    });
  }
  const fmtT = (ms) => { const t = Math.round(ms / 1000); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const LB = [], GL = SITE.solo ? { tones: '聲', order: '句', pairs: '對', listen: '聽', parts: '部', measure: '量', fill: '填', chain: '接', nums: '數', opp: '反', conv: '播' } : {}; // các trò trên sảnh, theo thứ tự ô
  const card = (href, zh, name, desc, badge, c) => SITE.solo
    ? (LB.push({ href, go: href === '#/day' ? (DY.begun() ? 'Đi tiếp' : 'Bắt đầu') : '', zh, name: esc(href === '#/day' ? 'Hành trình mỗi ngày' : name), desc: esc(desc), badge: esc(badge) }), `<a class="lb-tile${/day|exam|conv|again/.test(href) ? ' wide' : ''}" href="${href}"><span class="lb-zh zh no-tone">${zh}</span><b>${esc(name)}</b>${badge ? `<small>${esc(badge)}</small>` : ''}</a>`)
    : `<a class="card gm-card" href="${href}"><span class="gm-em c${c}">${zh}</span>
    <span class="gm-txt"><b>${esc(name)}</b><span class="note">${esc(desc)}</span></span>${badge ? `<span class="gm-badge">${esc(badge)}</span>` : ''}<span class="go">${ic('next')}</span></a>`;

  /* =====================================================================
     量 Lượng từ (v4.7.0)
     Danh từ rơi xuống trong khung "一 ＿ 書". Chạm đúng lượng từ trước khi chạm vạch đỏ.
     Sai hoặc chạm đáy → mất một mạng, hiện lượng từ đúng; danh từ đó gặp lại ở ván sau. Hết mạng là xong.
     Nhiễu không bao giờ là một lượng từ cũng nói được (khẩu ngữ Đài Loan), và không bao giờ là 個.
     ===================================================================== */
  function viewMeasure() {
    G.measure = G.measure || { lv: 2, best: {} };
    const b = G.measure.best[G.measure.lv];
    startScreen({
      life: 'measure', zh: '量', c: 1, title: 'Lượng từ', desc: 'Danh từ rơi xuống. Chạm đúng lượng từ (本, 張, 件, 條…) trước khi chữ chạm vạch đỏ.',
      opts: [{ id: 'lv', label: 'Cấp TOCFL', items: LV7, cur: G.measure.lv || 2, set: (v) => { G.measure.lv = +v; } }],
      best: b ? `Kỷ lục ${TOC[G.measure.lv] || ''}: <b>${b}</b> điểm` : '',
      time: () => "Giờ = tốc độ rơi: cấp càng cao chữ rơi càng nhanh, và nhanh dần trong ván",
      note: 'Danh từ theo cấp từ TOCFL; cấp cao có cả danh từ cấp thấp hơn. Một danh từ có thể đi với nhiều lượng từ (一支/一部手機), trò chỉ cho một lựa chọn đúng trong 4 viên. Chuỗi 5 câu đúng thì điểm nhân lên. Máy tính: phím 1–4.',
      duel: 'measure',
      go: () => playMeasure(G.measure.lv || 2)
    });
  }
  function playMeasure(lv) {
    const L = DATA.drill.liang, CL = {};
    L.cls.forEach((c) => { CL[c.m] = c; });
    // cấp C (5–7): chỉ hỏi danh từ + lượng từ cấp C tới cấp đã chọn; A1–B2 gồm cả cấp thấp hơn
    let pool = fresh('measure', L.nouns.filter((x) => x.lv <= lv && (lv < 5 || x.lv >= 5)), (x) => x.k || x.hz);
    let i = 0, score = 0, combo = 0, lives = livesOf('measure'), L0 = lives, done = 0, cur = null, pos = 0, last = 0, raf = 0, over = false, pause = 0;
    const missed = [];
    music('measure');
    app.innerHTML = `<div class="gm-full tn-full v2">
      ${hudBar('ms-stop', [['Mạng', hearts(lives, L0)], ['Điểm', '<b id="ms-score">0</b>'], ['Chuỗi', '<b id="ms-combo">0</b>']])}
      ${arena('measure', `${Scene.html('measure')}<div class="tn-stage" id="ms-stage"><div class="tn-line"></div>
        <div class="tn-word ms-word" id="ms-word"><div class="ms-np"><span class="ms-one zh">一</span><span class="ms-gap zh" id="ms-gap">＿</span><span class="ms-n zh no-tone" id="ms-n"></span></div><div class="ms-py py-line" id="ms-py"></div></div>
        <div class="tn-flash" id="ms-flash"></div></div>
      <div class="ls-opts ms-opts" id="ms-opts"></div>`)}
    </div>`;
    fitFull();
    const stage = $('#ms-stage'), word = $('#ms-word'); Scene.at(stage);
    const speed = () => 0.011 + Math.min(done, 40) * 0.00028 + (lv - 1) * 0.0008;
    let opts = [];
    function next() {
      if (i >= pool.length) { i = 0; pool = fresh('measure', pool, (x) => x.k || x.hz); }
      const n = pool[i++];
      const ans = n.a[Math.floor(Math.random() * n.a.length)];
      const bad = shuffle(L.cls.filter((c) => c.m !== '個' && !n.ok.includes(c.m) && c.lv <= lv + 1)).slice(0, 3).map((c) => c.m);
      opts = shuffle([ans].concat(bad));
      cur = { n, ans };
      pos = 0; word.style.transform = 'translateY(0)';
      $('#ms-gap').textContent = '＿'; $('#ms-gap').className = 'ms-gap zh';
      $('#ms-n').textContent = n.hz; $('#ms-py').textContent = n.py;
      word.classList.remove('pop', 'hit');
      // chữ dài (珍珠奶茶) nhỏ lại một cỡ; vị trí ngang luôn để cả khối nằm gọn trong khung (v4.8.1)
      word.classList.toggle('long', n.hz.length >= 3);
      word.style.setProperty('--x', '0px');
      const room = Math.max(0, stage.clientWidth - word.offsetWidth - 24);
      word.style.setProperty('--x', Math.round(12 + Math.random() * room) + 'px');
      $('#ms-opts').innerHTML = opts.map((m, k) => `<button class="ls-opt ms-o" data-k="${k}"><span class="zh no-tone">${esc(m)}</span><span class="ls-py">${esc(CL[m] ? CL[m].py : '')}</span></button>`).join('');
    }
    function flash(html) { const f = $('#ms-flash'); f.className = 'tn-flash show'; f.innerHTML = html; }
    const line = (n, m) => `<span class="zh">一${esc(m)}${esc(n.hz)}</span> <span class="tn-py">${yi(CL[m] ? CL[m].py : '')} ${esc(CL[m] ? CL[m].py : '')} ${esc(n.py)}</span><span class="note">${esc(n.vi)}${CL[m] ? ' · ' + esc(m) + ': ' + esc(CL[m].vi) : ''}</span>`;
    function loseLife(why) {
      lives--; combo = 0; lifeUI(lives, L0); $('#ms-combo').textContent = 0; Scene.light(0);
      const n = cur.n;
      mark('measure', n.k || n.hz, false);
      if (!missed.includes(n)) { missed.push(n); }
      $('#ms-gap').textContent = cur.ans; $('#ms-gap').className = 'ms-gap zh bad';
      $$('#ms-opts .ms-o').forEach((x) => { const m = opts[+x.dataset.k]; x.classList.add(m === cur.ans ? 'hit' : 'off'); });
      flash(`${line(n, cur.ans)}<span class="note">${esc(why)}</span>`);
      word.classList.add('hit');
      sayAns('一' + cur.ans + n.hz, 1); pause = voiceOn() ? 1800 : 1500;
      if (lives <= 0) { over = true; finishIn(1200, finish); }
    }
    function press(k) {
      if (!cur || pause > 0 || over) return;
      const m = opts[k], b = $(`#ms-opts [data-k="${k}"]`);
      if (m !== cur.ans) { sfx('bad'); if (b) b.classList.add('wrong'); loseLife('Bạn chọn ' + m + (CL[m] ? ' (' + CL[m].vi + ')' : '') + '.'); return; }
      combo++; done++; mark('measure', cur.n.k || cur.n.hz, true);
      const gain = 10 * Math.min(1 + Math.floor(combo / 5), 4);
      score += gain;
      $('#ms-score').textContent = score; $('#ms-combo').textContent = combo; Scene.light(combo);
      $('#ms-gap').textContent = m; $('#ms-gap').className = 'ms-gap zh ok';
      if (b) b.classList.add('hit');
      word.classList.add('pop'); sfx('ok');
      flash(`${line(cur.n, m)}<span class="note">+${gain}</span>`);
      if (combo % 5 === 0) stage.classList.add('fire'); else stage.classList.remove('fire');
      sayAns('一' + m + cur.n.hz, 1); pause = voiceOn() ? 1300 : 750;
    }
    function loop(ts) {
      if (over) return;
      const dt = last ? Math.min(ts - last, 50) : 0; last = ts;
      if (pause > 0) {
        pause -= dt;
        if (pause <= 0) { $('#ms-flash').className = 'tn-flash'; if (!over) next(); }
      } else if (cur) {
        pos += speed() * dt;
        word.style.transform = `translateY(${(pos / 100 * Math.max(0, stage.clientHeight - word.offsetHeight - 8)).toFixed(1)}px)`;
        if (pos >= 100) { sfx('bad'); loseLife('Chữ chạm vạch đỏ.'); }
      }
      raf = requestAnimationFrame(loop);
    }
    const onKey = (e) => { const k = optIdx(e, 4); if (k >= 0) press(k); };
    $('#ms-opts').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-k]'); if (b) { e.preventDefault(); press(+b.dataset.k); } });
    document.addEventListener('keydown', onKey);
    $('#ms-stop').addEventListener('click', () => { over = true; finish(); });
    cleanup = () => { over = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); };
    next(); raf = requestAnimationFrame(loop);

    function finish() {
      if (cleanup) { cleanup(); cleanup = null; }
      lastSong = null; Music.stop();
      const prev = G.measure.best[lv] || 0, rec = score > prev;
      if (rec) G.measure.best[lv] = score;
      scoreRun('measure', lv, score);
      saveG();
      resultScreen({
        zh: '量', c: 1, big: String(score), win: rec, home: '#/measure', homeLabel: 'Đổi cấp',
        sub: `${done} danh từ đúng · ${rec ? (prev ? 'Phá kỷ lục cũ ' + prev + '!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục ' + (TOC[lv] || '') + ': ' + prev}`,
        again: () => playMeasure(lv),
        listTitle: 'Lượng từ cần ôn', listNote: 'Ván sau sẽ hỏi lại các danh từ này trước.',
        list: missed.map((n) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">一${esc(n.a[0])}${esc(n.hz)}</div><div class="py-line">${esc(n.py)}</div><div class="note">${esc(n.vi)} · dùng ${esc(n.a.join(' / '))}${n.a[0] && CL[n.a[0]] ? ' (' + esc(CL[n.a[0]].vi) + ')' : ''}</div></div>${sayBtn('一' + n.a[0] + n.hz)}</div>`).join('')
      });
    }
  }

  /* =====================================================================
     填 Điền từ (v4.7.0)
     Chọn từ đúng cho chỗ trống tới khi hết mạng. Trả lời nhanh được thêm điểm; câu sai gặp lại ở ván sau.
     Bốn loại câu (tools/build_drill.py, tools/fill_tocfl.py): g ngữ pháp, c liên từ, w từ vựng theo ngữ cảnh, p đoạn văn 4–7 chỗ trống. Kho câu mới ở tools/fill/*.txt, dữ liệu ở games/data/fill.json.
     ===================================================================== */

  // Câu có 2 chỗ trống (如果…就): mỗi vế vào một chỗ; còn lại cả đáp án vào chỗ trống đầu.
  function fillParts(q) {
    if (q.p) return [q.a];   // đoạn văn: mỗi lượt chỉ hỏi một chỗ
    const n = q.zh.split('＿').length - 1, p = q.a.split('…');
    return n > 1 && p.length === n ? p : [q.a];
  }
  /* Thẻ giải thích sau khi trả lời (người dùng 2026-12-22: màu ở ô đáp án đã báo đúng/sai, chỗ này dành cho cách dùng). */
  function fillUse(q, tag, pick) {
    if (q.w || q.p) {   // từ vựng, đoạn văn: manh mối trong câu (nếu có) + nghĩa cả bốn lựa chọn
      const W = DATA.drill.fw || {};
      return `${q.e ? `<p class="fl-clue no-tone">${esc(q.e)}</p>` : ''}<ul class="fl-gl">${[q.a].concat(q.d).map((w) => `<li${w === q.a ? ' class="on"' : w === pick ? ' class="no"' : ''}><b class="zh no-tone">${esc(w)}</b> <span>${esc((W[w] || [])[0] || '')}</span> ${esc((W[w] || [])[1] || '')}</li>`).join('')}</ul>`
        + (q.p && q.i === q.p.q.length - 1 ? `<details class="fl-all"><summary>Nghĩa cả đoạn</summary><p class="no-tone">${esc(q.p.vi)}</p></details>` : '');
    }
    const u = (DATA.drill.use || {})[(q.g || 'c') + ':' + q.a];
    if (!u) return `<p class="note">${esc(tag)}</p>`;
    return `<dl class="fl-use"><dt>Cách dùng</dt><dd class="no-tone">${esc(u[0])}</dd><dt>Dùng khi</dt><dd class="no-tone">${esc(u[1])}</dd></dl>`;
  }
  /* Đoạn văn (2.10.0, người dùng 2026-12-22 "nội dung phong phú và đa dạng hơn, sát với TOCFL"): như phần đầu đề đọc Band B,
     một đoạn có 4–6 chỗ trống, hỏi lần lượt từng chỗ, chỗ đã trả lời thì điền sẵn đáp án. */
  const fillPass = (p) => p.q.map((b, i) => ({ p, i, lv: p.lv, zh: p.zh, a: b.a, d: b.d, e: b.e, vi: b.e }));
  const fillPassHtml = (q) => q.p.zh.split('＿').map((s, k) => esc(s) + (k < q.p.q.length
    ? (k < q.i ? `<b class="fl-done">${esc(q.p.q[k].a)}</b>` : k === q.i ? `<span class="fl-gap" data-i="0">${k + 1}</span>` : `<span class="fl-wait">${k + 1}</span>`) : '')).join('');
  // câu chứa chỗ trống đang hỏi, các chỗ khác đã điền: dùng để đọc và để ôn. playing: còn trong đoạn thì chỗ chưa hỏi để … (không lộ đáp án)
  function fillLine(q, f, raw, playing) {
    if (!q.p) return fillSent(q, f, raw);
    const full = q.p.zh.split('＿').map((s, k) => s + (k < q.p.q.length ? (k === q.i ? '＿' : playing && k > q.i ? '…' : q.p.q[k].a) : '')).join('');
    const line = (full.match(/[^。！？]+[。！？]?[」）]*/g) || [full]).find((x) => x.includes('＿')) || full;
    return line.split('＿').map((s) => (raw ? s : esc(s))).join(f(q.a, 0));
  }
  function fillSent(q, f, raw) {
    const parts = fillParts(q); let i = 0;
    return q.zh.split('＿').map((s, k) => (raw ? s : esc(s)) + (k < q.zh.split('＿').length - 1 ? f(parts[i] !== undefined ? parts[i] : '', i++) : '')).join('');
  }
  // câu nằm ở tệp riêng, chỉ tải khi vào trò này (4500 câu, không để trang chủ mở chậm)
  let flP = null;
  const flLoad = () => flP || (flP = fetch(dataUrl('data/fill.json'), SITE.ver ? {} : { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('fill'); return r.json(); })
    .then((d) => { Object.assign(DATA.drill, d); }).catch((e) => { flP = null; throw e; }));
  function viewFill() {
    flLoad().catch(() => { /* bấm Bắt đầu sẽ thử lại */ });
    G.fill = G.fill || { lv: 'A2', src: 'all', best: {} };
    const b = G.fill.best[G.fill.lv];
    startScreen({
      life: 'fill', zh: '填', c: 2, title: 'Điền từ', desc: 'Chọn từ đúng cho chỗ trống, trong câu lẻ và trong đoạn văn nhiều chỗ trống như phần đọc của đề TOCFL Band B.',
      opts: [
        { id: 'lv', label: 'Cấp TOCFL', items: [['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1'], ['C2', 'C2'], ['C2+', 'C2+'], ['all', 'Trộn']], cur: G.fill.lv || 'A2', set: (v) => { G.fill.lv = v; } },
        { id: 'src', label: 'Loại câu', items: [['all', 'Tất cả'], ['p', 'Đoạn văn'], ['w', 'Từ vựng'], ['g', 'Ngữ pháp'], ['c', 'Liên từ']], cur: G.fill.src || 'all', set: (v) => { G.fill.src = v; } }
      ],
      best: b ? `Kỷ lục ${G.fill.lv === 'all' ? 'Trộn' : G.fill.lv}: <b>${b}</b> điểm` : '',
      time: () => (G.fill.lv === 'all' ? 'Mỗi câu 12–26 giây tùy cấp của câu' : `Mỗi câu <b>${TIME.fill(G.fill.lv, { zh: '', a: '' })} giây</b>`) + ' · đoạn văn có thêm giờ đọc',
      note: 'Đúng và kịp giờ thì chơi tiếp không giới hạn; sai hoặc hết giờ mất một mạng, hết mạng là hết ván. Đúng được 10 điểm, cộng thêm điểm theo thời gian còn lại (tối đa +10). Câu sai gặp lại ở ván sau. Máy tính: phím 1–4.',
      duel: 'fill',
      go: () => loadThen(flLoad(), () => { if (DUEL.on) seedRand(DUEL.seed); playFill(G.fill.lv || 'A2', G.fill.src || 'all'); }, 'Chưa Tải Được Câu Điền Từ.')   // đấu: gieo lại sau khi tải để hai máy ra cùng câu
    });
  }
  function playFill(lv, src) {
    const F = DATA.drill.fill, FP = DATA.drill.fpass || [], GT = DATA.drill.gt, N = 12;
    const kind = (f) => src === 'all' || !!f[src];
    let pool = F.filter((f) => (lv === 'all' || f.lv === lv) && kind(f));
    if (pool.length < N) pool = pool.concat(F.filter((f) => !pool.includes(f) && kind(f)));
    const fk = (q) => q.zh + '|' + q.a;
    const pk = (p) => 'p:' + p.id, singles = src === 'p' ? [] : fresh('fill', pool, fk);
    let pass = src === 'p' || src === 'all' ? fresh('fill', FP.filter((p) => lv === 'all' || p.lv === lv), pk) : [];
    if (src === 'p' && lv !== 'all') {   // hết đoạn của cấp này thì sang cấp gần nhất
      const far = (p) => Math.abs(TOC.indexOf(p.lv) - TOC.indexOf(lv));
      pass = pass.concat(fresh('fill', FP.filter((p) => p.lv !== lv), pk).sort((a, b) => far(a) - far(b)));
    }
    // Tất cả: cứ 4 câu lẻ thì tới một đoạn văn
    const qs = [];
    for (let i = 0, k = 0; i < singles.length || k < pass.length;) {
      for (let j = 0; j < 4 && i < singles.length; j++) qs.push(singles[i++]);
      if (k < pass.length) qs.push(...fillPass(pass[k++]));
    }
    let n = 0, score = 0, right = 0, streak = 0, timer = 0, t0 = 0, lives = livesOf('fill');
    const L0 = lives;
    const wrong = [], failed = new Set();
    music('fill');
    function show() {
      const q = qs[n], opts = shuffle([q.a].concat(q.d)), T = TIME.fill(lv === 'all' ? '' : lv, q) * 1000;
      const tag = q.g ? (GT[q.g] ? GT[q.g].t : '') : q.t || '';
      const info = q.p ? `${lvTag(q.lv)}<span class="fl-kind">${esc(q.p.t)} · chỗ ${q.i + 1}/${q.p.q.length}</span>` : lvTag(q.lv);
      let done = false;
      app.innerHTML = `<div class="gm-full ls-full v2">
        ${hudBar('fl-stop', [['Mạng', hearts(lives, L0)], ['Điểm', `<b>${score}</b>`], ['Chuỗi', `<b>${streak}</b>`, '', 'pt-streak' + (streak >= 3 ? ' hot' : '')]])}
        ${arena('fill', `${Scene.html('fill', Scene.lit(streak))}${timeBar('fl-clock')}
        <div class="card or-q fl-q${q.p ? ' fl-pq' + (q.i ? ' same' : '') : ''}"><p class="${q.p ? 'fl-ps' : 'fl-zh'} zh no-tone">${q.p ? fillPassHtml(q) : fillSent(q, (p, i) => `<span class="fl-gap" data-i="${i}"></span>`)}</p><p class="note fl-vi" id="fl-vi">${info}</p></div>
        <div id="fl-out"></div>
        <div class="ls-opts fl-opts${opts.length === 2 ? ' two' : ''}" id="fl-opts">${opts.map((o, k) => `<button class="ls-opt fl-o" data-k="${k}" style="--len:${o.length}"><span class="zh no-tone">${esc(o)}</span></button>`).join('')}</div>`)}
        <div class="or-acts" id="fl-acts"></div>
      </div>`;
      fitFull(); Scene.at($('#fl-opts'), 0, -120);
      if (q.p) {   // chỗ đang hỏi phải nhìn thấy ngay, kể cả khi đoạn dài hơn khung chữ
        const box = $('.fl-pq'), gap = $('.fl-gap');
        if (box.scrollHeight > box.clientHeight + 2) box.scrollTop += gap.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2;
        else showIn(gap);
      }
      $('#fl-stop').addEventListener('click', () => { clearInterval(timer); finish(); });
      t0 = gnow();
      const bar = $('#fl-clock i'); secLeft(bar.parentNode, 1, T / 1000);
      sayNo(n + 1);
      clearInterval(timer);
      timer = setInterval(() => {
        const left = Math.max(0, 1 - (gnow() - t0) / T);
        if (bar) { bar.style.transform = `scaleX(${left.toFixed(3)})`; clockTint(bar.parentNode, left, T / 1000); secLeft(bar.parentNode, left, T / 1000); }
        if (left <= 0 && !done) answer(-1);
      }, 100);
      cleanup = () => clearInterval(timer);
      function answer(k) {
        if (done) return; done = true; clearInterval(timer);
        const pick = k >= 0 ? opts[k] : null, ok = pick === q.a;
        const left = Math.max(0, 1 - (gnow() - t0) / T);
        const parts = fillParts(q); document.querySelectorAll('.fl-gap').forEach((gap) => { gap.textContent = parts[+gap.dataset.i] || ''; gap.classList.add(ok ? 'ok' : 'bad'); });
        $$('#fl-opts .fl-o').forEach((x) => { const o = opts[+x.dataset.k]; x.classList.add(o === q.a ? 'hit' : (o === pick ? 'wrong' : 'off')); });
        if (!q.p) { $('#fl-vi').innerHTML = `${lvTag(q.lv)}${esc(q.vi)}`; mark('fill', fk(q), ok); } else {
          // đoạn văn: cả đoạn là một mục trong sổ; sai một chỗ thì ván sau gặp lại cả đoạn
          if (!ok) failed.add(q.p.id);
          note('fill', pk(q.p) + ':' + q.i, ok); saveG();
          if (!ok || q.i === q.p.q.length - 1) { seenOf('fill')[pk(q.p)] = [today(), failed.has(q.p.id) ? 0 : 1]; saveG(); }
          deskPush(fillLine(q, (p) => p, true, true), '', ok); duelTick(ok);
        }
        if (ok) {
          const gain = 10 + Math.round(left * 10);
          score += gain; right++; streak++; sfx('ok'); $('.gm-arena').classList.add('done-ok');
          $('#fl-out').innerHTML = `<div class="card or-out ok"><b class="fl-key zh no-tone">${esc(q.a)}</b> <span class="note">+${gain} điểm</span>${fillUse(q, tag, pick)}</div>`;
          $('#fl-acts').innerHTML = endBtn('fl-next', true, n + 1 < qs.length);
          $('#fl-next').addEventListener('click', next);
        } else {
          streak = 0; sfx('bad'); lives--; lifeUI(lives, L0);
          if (!wrong.includes(q)) { wrong.push(q); }
          $('#fl-out').innerHTML = `<div class="card or-out ok"><b class="fl-key zh no-tone">${esc(q.a)}</b>${pick ? '' : ' <span class="note">Hết giờ</span>'}${fillUse(q, tag, pick)}</div>`;
          $('#fl-acts').innerHTML = endBtn('fl-next', lives > 0, n + 1 < qs.length);
          $('#fl-next').addEventListener('click', lives > 0 ? next : finish);
          showIn($('#fl-out'));
        }
        const all = $('.fl-all'); if (all) all.addEventListener('toggle', () => nxStop());   // mở nghĩa cả đoạn ra đọc thì không tự sang câu
        Scene.light(streak); sayAns(fillLine(q, (p) => p, true, true));
        if (ok || !retap('#fl-next', '#fl-opts .hit')) autoNext('#fl-next', ok && n + 1 < qs.length, true);   // sai thì đứng lại cho đọc
      }
      $('#fl-opts').addEventListener('click', (e) => { const b = e.target.closest('.fl-o'); if (b) answer(+b.dataset.k); });
      onKeyFill = (e) => { const k = optIdx(e, opts.length); if (k >= 0) answer(k); };
    }
    let onKeyFill = null;
    const keyH = (e) => { if (onKeyFill) onKeyFill(e); };
    document.addEventListener('keydown', keyH);
    function next() { n++; if (n < qs.length) show(); else finish(); }
    function finish() {
      clearInterval(timer); document.removeEventListener('keydown', keyH); cleanup = null;
      lastSong = null; Music.stop();
      const prev = G.fill.best[lv] || 0, rec = score > prev;
      if (rec) G.fill.best[lv] = score;
      scoreRun('fill', lv, score);
      saveG();
      resultScreen({
        zh: '填', c: 2, big: String(score), win: rec, home: '#/fill', homeLabel: 'Đổi cấp',
        stars: starsN(right),
        sub: `Đúng ${right} câu · ${rec ? (prev ? 'Phá kỷ lục cũ ' + prev + '!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + prev}`,
        again: () => playFill(lv, src),
        listTitle: 'Câu cần ôn', listNote: 'Ván sau sẽ hỏi lại các câu này trước.',
        list: wrong.map((q) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh no-tone">${fillLine(q, (p) => `<b class="fl-ans">${esc(p)}</b>`)}</div>${q.vi ? `<div class="note">${esc(q.vi)}</div>` : ''}<div class="note">${esc(q.p ? 'Đoạn văn: ' + q.p.t : q.g ? (GT[q.g] ? GT[q.g].t : '') : q.t || q.e)}</div></div>${sayBtn(fillLine(q, (p) => p, true))}</div>`).join('')
      });
    }
    show();
  }

  /* =====================================================================
     接 Nối chữ (v4.9.0; làm lại ở 2.11.0, người dùng 2026-12-22 "Trò nối chữ hơi chán")
     Bản cũ: bốn từ, chỉ một từ bắt đầu bằng đúng chữ, nên nhìn chữ là ra, rồi phải chờ sang câu.
     Bản này: có một chữ, chọn ô ghép với nó thành từ có thật (đứng trước hay đứng sau đều được). Chữ vừa chọn thành chữ kế tiếp.
     Mỗi lượt có nhiều ô đúng, mỗi ô là một đường đi khác; đi tới chữ Đích thì được thêm nhiều giờ. Không có nút Câu tiếp.
     Ô nhiễu được tra với games/data/chain.json nên không bao giờ là một từ đúng.
     ===================================================================== */
  let chP = null;
  const chLoad = () => chP || (chP = fetch(dataUrl('data/chain.json'), SITE.ver ? {} : { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('chain'); return r.json(); })
    .then((d) => { DATA.chain = { real: d.real, one: new Set(d.one) }; }).catch((e) => { chP = null; throw e; }));
  // chữ quá dễ ghép (số, trợ từ, tiền tố, hậu tố): không làm ô nhiễu
  const CH_STOP = new Set('的了著過們者性化第不無沒有是很最太大小多少好老新家人子兒頭學生式型率度感力法品員長區市國語店費機室線車水山上下中前後裡外內全總每各這那哪幾一二三四五六七八九十百千萬兩半年月日天點分次個');
  function viewChain() {
    G.chain = G.chain || { lv: 2, best: {} }; G.chain.best = G.chain.best || {};
    const b = G.chain.best[G.chain.lv];
    startScreen({
      zh: '接', c: 0, title: 'Nối chữ', desc: 'Chọn ô ghép được với chữ ở giữa thành một từ. Chữ vừa chọn lại thành chữ kế tiếp: 生 → 日 → 本. Tìm đường tới chữ Đích để được thêm giờ.',
      opts: [{ id: 'lv', label: 'Cấp TOCFL', items: LV7, cur: G.chain.lv || 2, set: (v) => { G.chain.lv = +v; } }],
      time: () => `Bắt đầu với <b>${secTxt(TIME.chain(G.chain.lv || 2))}</b>, nối đúng thì được thêm giờ`,
      best: b ? `Kỷ lục ${TOC[G.chain.lv] || ''}: <b>${b}</b> từ` : '',
      note: 'Chữ bạn chọn có thể đứng trước hoặc đứng sau chữ ở giữa. Mỗi lượt có nhiều ô đúng, mỗi ô dẫn sang một đường khác. Số bước cạnh chữ Đích cho biết bạn đang tới gần hay đi xa. Nối đúng được cộng giờ, càng về sau cộng càng ít; tới Đích được cộng nhiều. Chọn sai mất 3 giây và đứt chuỗi, sai hai lần thì xem đáp án rồi đi tiếp. Mỗi từ chỉ dùng một lần. Cấp A1 đến B1 có mượn vài từ của cấp kế trên để đường đi không bị cụt. Từ chọn sai gặp lại ở ván sau. Máy tính: phím 1–6.',
      duel: 'chain',
      go: () => loadThen(Promise.all([needLv(G.chain.lv || 2), chLoad()]), () => playChain(G.chain.lv || 2), 'Chưa Tải Được Dữ Liệu Nối Chữ.')
    });
  }

  function playChain(lv) {
    const N = 6, top = lv < 4 ? lv + 1 : lv;
    const pool = DATA.tones.filter((w) => w.lv <= top && w.vi && /^[\u4e00-\u9fff]{2}$/.test(w.hz) && w.hz[0] !== w.hz[1]);
    const adj = new Map(), chars = new Set();          // chữ → (chữ ghép được → các từ)
    const put = (a, b, w) => { let m = adj.get(a); if (!m) adj.set(a, m = new Map()); const l = m.get(b); if (l) l.push(w); else m.set(b, [w]); };
    pool.forEach((w) => { const [a, b] = w.hz; put(a, b, w); put(b, a, w); if (w.lv <= lv) { chars.add(a); chars.add(b); } });
    const { real, one } = DATA.chain, isReal = (a, b) => (real[a] || '').includes(b) || (real[b] || '').includes(a);
    const used = new Set(), seen = new Set();
    // từ còn dùng được từ chữ c: [{ ch, w }]; lim = cấp cao nhất
    const links = (c, lim) => { const o = []; (adj.get(c) || new Map()).forEach((ws, ch) => { const l = ws.filter((w) => w.lv <= lim && !used.has(w.hz)); if (l.length) o.push({ ch, w: l.length > 1 ? fresh('chain', l, (x) => x.hz)[0] : l[0] }); }); return o; };
    const reach = (c, lim) => { const d = new Map([[c, 0]]), q = [c]; for (let i = 0; i < q.length; i++) (adj.get(q[i]) || new Map()).forEach((ws, ch) => { if (!d.has(ch) && ws.some((w) => w.lv <= lim && !used.has(w.hz))) { d.set(ch, d.get(q[i]) + 1); q.push(ch); } }); return d; };
    const road = top;                                   // đường tới đích được mượn từ cấp kế trên (A1–B1 ít từ)
    let cur = '', goal = '', dist = new Map(), goals = 0, score = 0, chain = 0, longest = 0, over = false, lock = false, opts = [], ans = null, miss = 0, tm = 0;
    const wrong = [], trail = [];
    music('chain');
    app.innerHTML = `<div class="gm-full ls-full v2">
      ${hudBar('ch-stop', [['Nối', '<b id="ch-s">0</b>'], ['Chuỗi', '<b id="ch-c">0</b>', 'ch-ck', 'pt-streak'], ['Tới đích', '<b id="ch-l">0</b>']])}
      ${arena('chain', `${timeBar('ch-clock')}
        <div class="ch-goal" id="ch-goal"></div>
        <div class="ch-cur"><div class="ch-row" id="ch-row"></div><p class="ch-last" id="ch-last" aria-live="polite"></p></div>
        <div class="ls-opts ch-six" id="ch-opts"></div>`)}
    </div>`;
    fitFull();
    /* Sông đèn hoa đăng (người dùng 2026-12-19: nền động theo lúc chơi, có hiệu ứng nối tiếp):
       mỗi từ nối đúng thả thêm một đèn mang chữ vừa nối, các đèn trôi nối đuôi nhau thành chuỗi; sai thì cả chuỗi tắt và chìm. */
    $('.gm-arena').insertAdjacentHTML('afterbegin', '<div class="ch-river" id="ch-river" aria-hidden="true"></div>');
    const LAMP = '<svg viewBox="0 0 48 40"><ellipse cx="24" cy="34" rx="20" ry="5" class="lw"/><path d="M8 30 Q4 18 14 14 Q16 24 24 30z M40 30 Q44 18 34 14 Q32 24 24 30z" class="lp2"/>'
      + '<path d="M14 30 Q12 14 24 6 Q36 14 34 30z" class="lp"/><path d="M24 30 Q18 20 24 10 Q30 20 24 30z" class="lp3"/><ellipse cx="24" cy="12" rx="3" ry="5" class="lf"/></svg>';
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function lamps() {
      const rv = $('#ch-river'); if (!rv) return;
      const live = $$('.ch-lamp:not(.out)', rv), MAX = 7;
      // đèn trôi ở khoảng nước giữa chữ và hàng ô; điện thoại xoay ngang không có khoảng đó thì trôi sát đáy
      const a = $('#ch-last').getBoundingClientRect().bottom, z = $('#ch-opts').getBoundingClientRect().top, mid = (z > a ? (a + z) / 2 : innerHeight - 24) / rv.offsetHeight * 100;
      const place = () => $$('.ch-lamp:not(.out)', rv).forEach((el, i, all) => {
        const j = all.length - 1 - i;                       // đèn mới nhất ở gần mép trái
        const x = 14 + j * 12, y = mid + Math.sin(j * 0.9) * 2;
        el.style.left = x + '%'; el.style.top = y + '%';
        el.classList.toggle('far', j >= MAX - 1);
      });
      if (chain === 0) {
        live.forEach((el) => { el.classList.add('out'); setTimeout(() => el.remove(), 1400); });
        return;
      }
      const el = document.createElement('i');
      el.className = 'ch-lamp new'; el.innerHTML = LAMP + `<b class="ch-ref"></b><em class="zh no-tone">${esc(cur)}</em>`;
      el.style.left = "-12%"; el.style.top = mid + '%';
      el.firstChild.style.animationDelay = (-Math.random() * 3).toFixed(2) + 's';
      rv.appendChild(el);
      $$('.ch-lamp:not(.out)', rv).slice(0, -MAX).forEach((o) => { o.classList.add('gone'); setTimeout(() => o.remove(), 1200); });
      if (still) { el.classList.remove('new'); place(); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.remove('new'); place(); }));
    }
    $('#ch-stop').addEventListener('click', () => { over = true; finish(); });
    const ck = clock('ch-clock', TIME.chain(lv), () => { over = true; finish(); });
    const later = (ms, f) => { clearTimeout(tm); tm = setTimeout(() => { if (!over) f(); }, ms); };
    const say = (html, bad) => { const el = $('#ch-last'); el.className = 'ch-last' + (bad ? ' bad' : ''); el.innerHTML = html; };
    const told = (w) => `<b class="zh no-tone">${esc(w.hz)}</b> <span class="py-line">${esc(w.py)}</span><span class="note">${lvTag(w.lv)}${esc(w.vi)}</span>`;
    // chữ bắt đầu, hoặc chữ mới khi hết đường: phải có ít nhất ba lối ra
    function start() {
      const l = [...chars].filter((c) => !seen.has(c)), n = (c) => links(c, road).length;
      cur = shuffle(l.filter((c) => n(c) >= 3))[0] || l.sort((a, b) => n(b) - n(a))[0]; seen.add(cur);
    }
    // đích càng về sau càng xa: 2, 2, 3, 3, 4, 4, 5 bước
    function aim() {
      const d = reach(cur, road);
      for (let k = Math.min(5, 2 + (goals >> 1)); k > 1; k--) {
        const l = [...d.keys()].filter((c) => d.get(c) === k && chars.has(c) && !seen.has(c));
        if (l.length) { goal = shuffle(l)[0]; dist = reach(goal, road); return; }
      }
      goal = ''; dist = new Map();
    }
    function drawGoal() {
      const el = $('#ch-goal'), n = dist.get(cur);
      el.className = 'ch-goal' + (n === 1 ? ' near' : '');
      el.innerHTML = goal ? `<span>Đích</span><b class="zh no-tone">${esc(goal)}</b><span>${n === 1 ? 'ngay bước này' : `còn ${n} bước`}</span>` : '';
    }
    const drawRow = () => { $('#ch-row').innerHTML = `<i class="ch-slot"></i><b class="zh no-tone">${esc(cur)}</b><i class="ch-slot"></i>`; };
    function traps(good, need) {
      const no = new Set(good.map((x) => x.ch)), out = [], solo = one.has(cur);
      const add = (list, max) => { for (const c of shuffle(list)) { if (out.length >= max) return; if (c === cur || c === goal || no.has(c) || CH_STOP.has(c) || (solo && one.has(c)) || isReal(cur, c)) continue; no.add(c); out.push(c); } };
      add(good.flatMap((x) => [...(adj.get(x.ch) || new Map()).keys()].filter((c) => chars.has(c))), Math.min(2, need));   // chữ đi được với ô đúng: gần nghĩa nên dễ nhầm
      add([...chars], need);
      return out.map((ch) => ({ ch, w: null }));
    }
    function ask() {
      let l = links(cur, lv); if (!l.length) l = links(cur, top);
      if (!l.length) { say(`${told(trail[trail.length - 1])}<span class="note">Chữ ${esc(cur)} hết đường, sang chữ mới.</span>`); start(); goal = ''; l = links(cur, road); }
      if (!l.length) { over = true; finish(); return; }     // đã dùng hết từ của cấp này
      dist = goal ? reach(goal, road) : dist;
      if (!goal || !(dist.get(cur) <= 6)) aim();            // đích hết đường tới, hoặc đã đi quá xa: đổi đích
      // một ô chắc chắn đi về phía đích; các ô đúng còn lại ưu tiên từ cần gặp lại và chữ còn lối ra
      const near = dist.get(cur), go = goal ? links(cur, road).filter((x) => dist.get(x.ch) === near - 1) : [], key = (x) => x.w.hz;
      const good = go.length ? [fresh('chain', go, key)[0]] : [], rest = fresh('chain', l, key).filter((x) => !good.some((g) => g.ch === x.ch));
      const exits = (x) => links(x.ch, top).some((y) => y.ch !== cur), want = lv < 3 || Math.random() < 0.35 ? 3 : 2;
      good.push(...rest.filter(exits).concat(rest.filter((x) => !exits(x))).slice(0, want - good.length));
      ans = good[0]; miss = 0;
      opts = shuffle(good.concat(traps(good, N - good.length)));
      drawGoal(); drawRow();
      $('#ch-opts').innerHTML = opts.map((o, k) => `<button class="ls-opt ch-o" data-k="${k}"><span class="zh no-tone">${esc(o.ch)}</span></button>`).join('');
      lock = false;
    }
    const nums = () => { $('#ch-s').textContent = score; $('#ch-c').textContent = chain; $('#ch-l').textContent = goals; $('#ch-ck').classList.toggle('hot', chain >= 3); };
    // chữ bay vào chỗ trống bên cạnh, cả từ trượt đi để chữ mới đứng vào giữa
    async function step(o, btn, shown) {
      const { w, ch } = o, left = w.hz[0] === ch, row = $('#ch-row'), slot = $$('.ch-slot', row)[left ? 0 : 1];
      used.add(w.hz); trail.push(w); seen.add(ch); say(told(w)); sayAns(w.hz);
      await Motion.fly($('.zh', btn), slot);
      if (over) return;
      slot.className = 'zh no-tone ch-in'; slot.textContent = ch;
      cur = ch; lamps();
      const hit = ch === goal && !shown;                     // đáp án được chỉ thì không tính là tới đích
      if (ch === goal && shown) goal = '';
      if (hit) {
        goals++; nums(); const s = TIME.chainGoal(goals); ck.resume(); ck.add(s); ck.pause(); sfx('win');
        const el = $('#ch-goal'); el.className = 'ch-goal won'; el.innerHTML = `<b class="zh no-tone">${esc(goal)}</b><span>Tới đích! Thêm ${s} giây</span>`; goal = '';
      }
      later(hit ? 900 : 260, async () => {
        await Motion.shift(row, slot, $('b', row));
        if (over) return; ck.resume(); ask();
      });
    }
    function answer(k) {
      if (lock || over) return;
      const o = opts[k], b = $(`#ch-opts [data-k="${k}"]`); if (!o || !b || b.disabled) return;
      if (o.w) {
        lock = true; b.classList.add('hit'); $$('#ch-opts .ch-o').forEach((x) => { if (x !== b) x.classList.add('off'); });
        score++; chain++; longest = Math.max(longest, chain); sfx('ok'); nums();
        if (miss && o === ans) { deskPush(o.w.hz, o.w.vi, true); duelTick(true); } else mark('chain', o.w.hz, true);   // vừa sai ở từ này thì ván sau vẫn hỏi lại
        ck.add(TIME.chainAdd(score)); ck.pause(); step(o, b); return;
      }
      miss++; chain = 0; sfx('bad'); nums(); lamps(); ck.add(-3);
      b.classList.add('wrong'); b.disabled = true;
      if (miss === 1) { mark('chain', ans.w.hz, false); if (!wrong.includes(ans.w)) wrong.push(ans.w); }
      say(`<b class="zh no-tone">${esc(cur + o.ch)}</b> và <b class="zh no-tone">${esc(o.ch + cur)}</b> đều không phải là từ.`, true);
      if (miss < 2) return;
      lock = true; ck.pause();
      opts.forEach((x, i) => $(`#ch-opts [data-k="${i}"]`).classList.add(x.w ? 'hit' : 'off'));
      later(700, () => step(ans, $(`#ch-opts [data-k="${opts.indexOf(ans)}"]`), true));
    }
    $('#ch-opts').addEventListener('click', (e) => { const b = e.target.closest('.ch-o'); if (b) answer(+b.dataset.k); });
    const keyH = (e) => { const k = optIdx(e, N); if (k >= 0) answer(k); };
    document.addEventListener('keydown', keyH);
    cleanup = () => { over = true; clearTimeout(tm); ck.stop(); document.removeEventListener('keydown', keyH); };
    function finish() {
      if (lock === 'end') return; lock = 'end';
      clearTimeout(tm); ck.stop(); document.removeEventListener('keydown', keyH); cleanup = null; lastSong = null; Music.stop();
      const prev = G.chain.best[lv] || 0, rec = score > prev;
      if (rec) G.chain.best[lv] = score; scoreRun('chain', lv, score); saveG();
      resultScreen({
        zh: '接', c: 0, big: String(score), win: rec, stars: starsN(score),
        sub: `Nối được ${score} từ · tới đích ${goals} lần · chuỗi dài nhất ${longest} · ${rec ? (prev ? 'Kỷ lục mới!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + prev}`,
        again: () => playChain(lv), home: '#/chain', homeLabel: 'Đổi cấp',
        listTitle: 'Chuỗi vừa nối', listNote: wrong.length ? 'Ván sau sẽ hỏi lại các từ chọn sai trước.' : 'Không chọn sai từ nào.',
        list: `<p class="zh no-tone ch-all">${trail.map((w) => (wrong.includes(w) ? `<b class="fl-ans">${esc(w.hz)}</b>` : esc(w.hz))).join(' → ')}</p>`
          + wrong.map((w) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(w.hz)}</div><div class="py-line">${esc(w.py)}</div><div class="note">${lvTag(w.lv)}${esc(w.vi)}</div></div>${sayBtn(w.hz)}</div>`).join('')
      });
    }
    start(); ask();
  }

  /* =====================================================================
     數 Nghe số, giá, giờ, ngày (v4.9.0)
     Nghe một con số đọc bằng tiếng Trung (giá tiền, giờ, ngày tháng, số điện thoại), chọn đúng trong 4 đáp án.
     Đáp án nhiễu là những chỗ hay nghe nhầm: 四/十, 一/七, có hay không có 零, đảo chữ số, lệch một đơn vị.
     ===================================================================== */
  const CN = '零一二三四五六七八九';
  // số → cách đọc (đến hàng trăm triệu); liang = đọc 兩 trước 百/千/萬
  function zhNum(n, liang = true) {
    if (n === 0) return '零';
    const four = (x, lead) => { // 0..9999
      const d = [Math.floor(x / 1000), Math.floor(x / 100) % 10, Math.floor(x / 10) % 10, x % 10], u = ['千', '百', '十', ''];
      let s = '', zero = false, started = false;
      d.forEach((v, i) => {
        if (v === 0) { if (started) zero = true; return; }
        if (zero) { s += '零'; zero = false; }
        if (lead && !started && i === 2 && v === 1) s += '十';          // 十二 chứ không 一十二 (đứng đầu số)
        else s += (v === 2 && liang && (i === 0 || i === 1) ? '兩' : CN[v]) + u[i];
        started = true;
      });
      return s;
    };
    if (n < 10000) return four(n, true);
    const hi = Math.floor(n / 10000), lo = n % 10000;
    let s = (hi === 2 && liang ? '兩' : four(hi, true)) + '萬';
    if (lo) s += (lo < 1000 ? '零' : '') + four(lo, false);
    return s;
  }
  const zh2 = (n) => (n === 2 ? '兩' : zhNum(n)); // 兩塊, 兩點
  const digits = (str) => str.split('').map((c) => (/\d/.test(c) ? CN[+c] : c === '-' ? '，' : c)).join('');
  const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], WZ = '天一二三四五六';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const NUM_KIND = { price: 'Giá tiền', time: 'Giờ', date: 'Ngày tháng', phone: 'Số điện thoại', order: 'Mã đơn hàng', item: 'Mã hàng', serial: 'Số seri', model: 'Số máy', plate: 'Biển số xe', mix: 'Ngẫu nhiên' };
  const NUM_ZH = { price: '價錢', time: '時間', date: '日期', phone: '電話', order: '訂單編號', item: '商品編號', serial: '序號', model: '型號', plate: '車牌' };
  /* v5.5.0 (người dùng 2026-12-19: "ghi theo kiểu Đài Loan, thêm mã đơn hàng, mã hàng, số seri, số máy, biển số… code tự động tráo
     số, chữ, không cần phải soạn"): mọi câu do máy sinh ngẫu nhiên, đáp án nhiễu cũng do máy tráo từ đáp án đúng.
     Cách ghi kiểu Đài Loan: NT$1,250 · 下午 3:20 · 12/19（六）tháng trước ngày · 民國115年 · 0912-345-678 · (02)2345-6789 ·
     biển số ABC-1234 (biển Đài Loan bỏ số 4, chữ I và O). Đọc mã: từng chữ số, chữ cái đọc riêng, gạch nối đọc 槓. */
  const pick1 = (a) => a[Math.floor(Math.random() * a.length)];
  const LET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';                 // bỏ I, O như mã thật (dễ nhầm với 1, 0)
  // chữ cái nghe dễ nhầm khi đọc kiểu tiếng Anh
  const LET_NEAR = ['BDEGPTVZ', 'MN', 'FSX', 'AHJK', 'QUW', 'CTZ', 'LR', 'Y'];
  // chữ số nghe dễ nhầm: 一/七, 六/九, 四/十(零), 三/八 (nghe nhanh), 二/兩
  const DIG_NEAR = { 0: '4', 1: '7', 2: '8', 3: '8', 4: '0', 5: '9', 6: '9', 7: '1', 8: '3', 9: '6' };
  const nearLet = (c) => { const g = LET_NEAR.find((x) => x.includes(c) && x.length > 1); return g ? pick1(g.replace(c, '').split('')) : pick1(LET.replace(c, '').split('')); };
  const rd = (n, no4) => Array.from({ length: n }, () => (no4 ? '012356789' : '0123456789')[rnd(0, no4 ? 8 : 9)]).join('');
  const rl = (n) => Array.from({ length: n }, () => pick1(LET.split(''))).join('');
  /* v5.5.1 (người dùng 2026-12-20: "thêm accent nói chữ cái tiếng Anh của người Đài Loan"): giọng zh-TW đọc chữ cái theo
     cách người Đài Loan hay nói, ghi bằng chữ Hán gần âm (A 欸, F 欸夫, R 阿爾, W 達布六, Z 賊…). Chọn ở màn bắt đầu
     "Đọc chữ cái": Giọng Đài Loan (mặc định) hoặc Kiểu tiếng Anh (để máy tự đọc chữ Latin). */
  // người dùng 2026-12-20 sửa: X 嚓, S 欸似 (S nối sì), D đọc như "two" tiếng Anh; A, K, V, M, Z để máy đọc kiểu tiếng Anh (null)
  const TW_ABC = { A: null, B: '逼', C: '西', D: ' two ', E: '衣', F: '欸夫', G: '基', H: '欸曲', I: '愛', J: '接', K: null, L: '欸樓', M: null,
    N: '恩', O: '歐', P: '批', Q: '克優', R: '阿爾', S: '欸似', T: '踢', U: '優', V: null, W: '達布六', X: '嚓', Y: '歪', Z: null };
  const accent = (zh) => ((G.nums && G.nums.acc) === 'en' ? zh : zh.replace(/ ?\b([A-Z])\b ?/g, (m, c) => (TW_ABC[c] || ' ' + c + ' ') + '，').replace(/，(?=[，。]|$)/g, ''));
  // đọc một mã: số đọc từng chữ số, chữ cái đọc riêng (cách nhau), "-" đọc 槓 hoặc ngắt hơi
  function readCode(s, dash = '槓') {
    return Array.from(s).map((c) => (/\d/.test(c) ? CN[+c] : /[A-Z]/.test(c) ? ' ' + c + ' ' : c === '-' ? (dash === '，' ? '，' : ' ' + dash + ' ') : c === ' ' ? '，' : c)).join('').replace(/\s+/g, ' ').trim();
  }
  // tráo một mã thành mã gần giống: đổi 1 chữ số / chữ cái sang chữ dễ nghe nhầm, hoặc đảo 2 ký tự liền nhau cùng loại
  function scramble(s, from = 0, no4 = false) {
    const ch = Array.from(s), idx = ch.map((c, i) => (i >= from && /[0-9A-Z]/.test(c) ? i : -1)).filter((i) => i >= 0);
    if (!idx.length) return s;
    const r = Math.random();
    if (r < .3) {
      const pairs = idx.filter((i) => idx.includes(i + 1) && /\d/.test(ch[i]) === /\d/.test(ch[i + 1]) && ch[i] !== ch[i + 1]);
      if (pairs.length) { const i = pick1(pairs); [ch[i], ch[i + 1]] = [ch[i + 1], ch[i]]; return ch.join(''); }
    }
    const i = pick1(idx), c = ch[i];
    if (/\d/.test(c)) {
      let d = r < .75 ? DIG_NEAR[c] : String(rnd(0, 9));
      if (d === c) d = String((+c + 1) % 10);
      if (no4 && d === '4') d = c === '1' ? '7' : '1';
      ch[i] = d;
    }
    else ch[i] = nearLet(c);
    return ch.join('');
  }
  function codeQ(a, zh, from, no4, rate) {
    const d = [];
    for (let t = 0; t < 40 && d.length < 3; t++) { const v = scramble(a, from, no4); if (v !== a && !d.includes(v)) d.push(v); }
    return { zh, a, d, rate };
  }
  const tw = (n) => n.toLocaleString('en-US');                 // 1,250 kiểu Đài Loan
  // mỗi câu: { zh (đọc), a (đáp án hiện), d (nhiễu), rate? }
  function numQ(kind, lv) {
    const uniq = (a, list) => [...new Set(list.filter((x) => x !== a))];
    const fast = lv === 4 ? 1.05 : lv === 3 ? 0.95 : 0.85;
    if (kind === 'price') {
      const n = lv === 1 ? rnd(2, 99) : lv === 2 ? rnd(10, 99) * 10 + (Math.random() < .4 ? 0 : rnd(1, 9)) : lv === 3 ? rnd(1, 9) * 1000 + [0, rnd(1, 9) * 10, rnd(1, 9) * 100 + rnd(0, 9) * 10][rnd(0, 2)] : [rnd(1, 99) * 1000 + [0, rnd(1, 9) * 100, 5000][rnd(0, 2)], rnd(11, 99) * 100, rnd(11, 99) * 1000][rnd(0, 2)];
      let say = zh2(n);
      // kiểu nói tắt ở Đài Loan: 一千二 = 1.200, 兩萬三 = 23.000 (cấp 4)
      if (lv === 4 && n >= 1100 && n < 10000 && n % 1000 && !(n % 100) && Math.random() < .6) say = zhNum(Math.floor(n / 1000) * 1000) + CN[n % 1000 / 100];
      if (lv === 4 && n >= 11000 && n < 100000 && n % 10000 && !(n % 1000) && Math.random() < .6) say = zhNum(Math.floor(n / 10000) * 10000) + CN[n % 10000 / 1000];
      const s = String(n), sw = s.length > 1 ? s[1] + s[0] + s.slice(2) : s;
      const fz = n.toString().replace(/4/g, '§').replace(/10/g, '4').replace(/§/g, '10'); // 四 ↔ 十
      const tail = n >= 1000 && !(n % 100) ? Math.floor(n / 1000) * 1000 + (n % 1000) / 10 : 0;   // 一千二 ↔ 一千零二十
      const cand = uniq(n, [+sw, n * 10, Math.round(n / 10) || n + 1, +fz, tail, n + (lv > 2 ? 100 : 10), n - (lv > 2 ? 100 : 1), +(s.replace(/0/, '') || 0), +(s.slice(0, 1) + '0' + s.slice(1))]).filter((x) => x > 0 && x !== n);
      const f = (x) => 'NT$' + tw(x);
      return { zh: say + pick1(['塊', '塊', '塊錢', '元']), a: f(n), d: shuffle(cand).slice(0, 3).map(f), rate: fast };
    }
    if (kind === 'time') {
      // buổi: 早上 6–11, 中午 12, 下午 1–5, 晚上 6–11, 凌晨 1–4 (cấp 4). Hiện kiểu Đài Loan: 下午 3:20; cấp 4 có giờ tàu xe 24 giờ (15:20)
      const parts = lv >= 4 ? ['早上', '中午', '下午', '晚上', '凌晨'] : ['早上', '中午', '下午', '晚上'];
      const h24mode = lv === 4 && Math.random() < .35;
      const part = lv >= 3 && !h24mode ? pick1(parts) : '';
      const h = h24mode ? rnd(0, 23) : part === '早上' ? rnd(6, 11) : part === '中午' ? 12 : part === '下午' ? rnd(1, 5) : part === '晚上' ? rnd(6, 11) : part === '凌晨' ? rnd(1, 4) : rnd(1, 12);
      const m = lv === 1 ? [0, 30][rnd(0, 1)] : lv === 2 ? rnd(0, 11) * 5 : lv === 4 && !h24mode && Math.random() < .3 ? [50, 55][rnd(0, 1)] : rnd(0, 59);
      const mm = (x) => String(x).padStart(2, '0');
      const disp = (p, hh, x) => (p ? p + ' ' : '') + (h24mode ? mm(hh) : hh) + ':' + mm(x);
      let zh;
      if (h24mode) zh = `${zhNum(h, false)}點` + (m === 0 ? '整' : (m < 10 ? '零' : '') + zhNum(m, false) + '分');
      else if (lv === 4 && m >= 50) zh = `${part}差${zhNum(60 - m)}分${zh2(h % 12 + 1)}點`; // 差五分三點 = 2:55
      else zh = `${part}${zh2(h)}點` + (m === 0 ? '' : m === 30 && Math.random() < .6 ? '半' : (m < 10 ? '零' : '') + zhNum(m, false) + (m >= 10 && lv >= 3 && Math.random() < .5 ? '' : '分'));
      const nh = (x) => (h24mode ? (x + 24) % 24 : ((x + 11) % 12) + 1);
      const a = disp(part, h, m);
      const rev = m < 10 ? m * 10 % 60 : m % 10 * 10 + Math.floor(m / 10);
      const cand = [disp(part, nh(h + 1), m), disp(part, nh(h - 1), m), disp(part, h, (m + 10) % 60), disp(part, h, rev % 60), disp(part, h, (m + 30) % 60)];
      if (part) cand.push(disp(pick1(parts.filter((x) => x !== part)), h, m), disp(pick1(parts.filter((x) => x !== part)), h, m));
      if (h24mode) cand.push(disp('', (h + 12) % 24, m));
      return { zh, a, d: shuffle(uniq(a, cand)).slice(0, 3), rate: fast };
    }
    if (kind === 'date') {
      // Đài Loan ghi tháng trước ngày: 12/19（六）; năm dương lịch 2026/12/19 hoặc năm Dân Quốc 115/12/19 (= 2026 − 1911)
      const Y = lv === 4 ? rnd(2018, 2032) : new Date().getFullYear();
      const mo = rnd(1, 12), dd = rnd(1, 28), wdOf = (y, m2, d2) => new Date(y, m2 - 1, d2).getDay(), wd = wdOf(Y, mo, dd);
      if (lv === 1) {
        const a = '週' + WZ[wd].replace('天', '日');
        return { zh: '星期' + WZ[wd], a, d: shuffle(Array.from(WZ).map((c) => '週' + c.replace('天', '日')).filter((x) => x !== a)).slice(0, 3) };
      }
      const roc = lv === 4 && Math.random() < .5;
      const f = (y, m2, d2, w2) => (lv === 4 ? (roc ? y - 1911 : y) + '/' : '') + `${m2}/${d2}` + (lv >= 3 ? `（${WZ[w2].replace('天', '日')}）` : '');
      const zh = (lv === 4 ? (roc ? '民國' + zhNum(Y - 1911, false) : digits(String(Y))) + '年' : '') + `${zhNum(mo, false)}月${zhNum(dd, false)}號` + (lv >= 3 ? '，星期' + WZ[wd] : '');
      const a = f(Y, mo, dd, wd);
      const swapOk = dd <= 12 && dd !== mo;
      const cand = [f(Y, mo, dd === 28 ? 27 : dd + 1, wd), f(Y, mo === 12 ? 11 : mo + 1, dd, wd), f(Y, mo, dd > 10 ? dd - 10 : dd + 10, wd),
        swapOk ? f(Y, dd, mo, wd) : f(Y, mo, Math.max(1, dd - 2), wd)];
      if (lv >= 3) cand.push(f(Y, mo, dd, (wd + 1) % 7), f(Y, mo, dd, (wd + 6) % 7));
      if (lv === 4) cand.push(f(Y + 1, mo, dd, wd), f(Y - 10, mo, dd, wd));
      return { zh, a, d: shuffle(uniq(a, cand)).slice(0, 3), rate: fast };
    }
    if (kind === 'phone') {
      // Đài Loan: số máy lẻ 分機 · số bàn Đài Bắc 2345-6789 · di động 0912-345-678 · (02)2345-6789 轉 123
      let a, zh, from = 0;
      if (lv === 1) { const x = rd(rnd(3, 4)); a = '分機 ' + x; zh = '分機' + readCode(x); from = 3; }
      else if (lv === 2) { const x = rnd(2, 8) + rd(3) + '-' + rd(4); a = x; zh = readCode(x, '，'); }
      else if (lv === 3) { const x = '09' + rd(2) + '-' + rd(3) + '-' + rd(3); a = x; zh = readCode(x, '，'); from = 2; }
      else {
        const area = pick1(['02', '03', '04', '05', '06', '07']), body = area === '02' ? rnd(2, 8) + rd(3) + '-' + rd(4) : rnd(2, 8) + rd(2) + '-' + rd(4);
        const ext = Math.random() < .5 ? rd(3) : '';
        a = `(${area})${body}` + (ext ? ' #' + ext : '');
        zh = readCode(area, '，') + '，' + readCode(body, '，') + (ext ? '，轉' + readCode(ext) : ''); from = 4;
      }
      return codeQ(a, zh, from, false, lv === 4 ? 1.05 : 0.85);
    }
    if (kind === 'order') {
      // 訂單編號: số dài theo ngày đặt hàng, cấp cao có chữ cái như mã sàn thương mại điện tử
      const d0 = new Date(Date.now() - rnd(0, 60) * 864e5), ymd = String(d0.getFullYear()).slice(2) + String(d0.getMonth() + 1).padStart(2, '0') + String(d0.getDate()).padStart(2, '0');
      const a = lv === 1 ? rd(6) : lv === 2 ? ymd + rd(4) : lv === 3 ? rl(2) + ymd + rd(4) : ymd + rl(2) + rd(2) + rl(2) + rd(2);
      return codeQ(a, (lv >= 2 ? pick1(['您的訂單編號是', '訂單編號', '訂單號碼是']) : '訂單') + readCode(a), 0, false, fast);
    }
    if (kind === 'item') {
      // 商品編號 / 貨號 kiểu nhãn kệ hàng
      const a = lv === 1 ? rl(1) + '-' + rd(3) : lv === 2 ? rl(2) + '-' + rd(4) : lv === 3 ? rl(2) + '-' + rd(4) + '-' + rl(1) : rl(2) + rd(1) + '-' + rd(4) + '-' + rl(2);
      return codeQ(a, pick1(['商品編號', '貨號', '這個商品的編號是']) + readCode(a), 0, false, fast);
    }
    if (kind === 'serial') {
      // 序號 trên máy, phiếu bảo hành
      const g = () => Array.from({ length: 4 }, () => (Math.random() < .5 ? rl(1) : rd(1))).join('');
      const a = lv === 1 ? 'SN' + rd(4) : lv === 2 ? g() + rd(2) : lv === 3 ? g() + '-' + g() : g() + '-' + g() + '-' + g();
      return codeQ(a, pick1(['序號', '產品序號是', '序號是']) + readCode(a), lv === 1 ? 2 : 0, false, fast);
    }
    if (kind === 'model') {
      // 型號 (số máy / mã máy) như trên tủ lạnh, máy giặt, điện thoại
      const a = lv === 1 ? rl(1) + rd(2) : lv === 2 ? rl(2) + '-' + rd(3) : lv === 3 ? rl(2) + '-' + rl(1) + rd(4) : rl(2) + '-' + rl(2) + rd(4) + rl(1);
      return codeQ(a, pick1(['型號', '這台機器的型號是', '機型']) + readCode(a), 0, false, fast);
    }
    // plate: biển số Đài Loan, không có số 4 và chữ I, O. Xe máy 123-ABC, ô tô ABC-1234
    const a = lv === 1 ? rl(2) + '-' + rd(3, true) : lv === 2 ? rd(3, true) + '-' + rl(3) : rl(3) + '-' + rd(4, true);
    return codeQ(a, pick1(['車牌', '車牌號碼是', '那台車的車牌是']) + readCode(a, '，'), 0, true, lv === 4 ? 1.05 : 0.85);
  }

  function viewNums() {
    G.nums = G.nums || { lv: 2, kind: 'mix', best: {} };
    const key = () => (G.nums.kind || 'mix') + (G.nums.lv || 2), b = G.nums.best[key()];
    startScreen({
      life: 'nums', zh: '數', c: 3, title: 'Nghe số, giá, giờ', desc: 'Nghe giá tiền, giờ, ngày tháng, số điện thoại, mã đơn hàng, mã hàng, số seri, số máy, biển số xe đọc bằng tiếng Trung, chọn đúng cách ghi kiểu Đài Loan. Đề do máy tự sinh, không hết câu. Đúng và kịp giờ thì chơi tiếp không giới hạn; sai hoặc hết giờ mất một mạng, hết mạng là hết ván.',
      opts: [
        { id: 'kind', label: 'Loại số', items: Object.entries(NUM_KIND), cur: G.nums.kind || 'mix', set: (v) => { G.nums.kind = v; } },
        { id: 'lv', label: 'Độ khó', items: [[1, 'Dễ'], [2, 'Vừa'], [3, 'Khó'], [4, 'Rất khó']], cur: G.nums.lv || 2, set: (v) => { G.nums.lv = +v; } },
        { id: 'acc', label: 'Đọc chữ cái', items: [['tw', 'Giọng Đài Loan'], ['en', 'Kiểu tiếng Anh']], cur: G.nums.acc || 'tw', set: (v) => { G.nums.acc = v; } }
      ],
      time: () => (G.nums.kind === 'mix' || !G.nums.kind ? `Mỗi câu <b>${TIME.nums(G.nums.lv || 2, 'price')}–${TIME.nums(G.nums.lv || 2, 'order')} giây</b> tùy loại số` : `Mỗi câu <b>${TIME.nums(G.nums.lv || 2, G.nums.kind)} giây</b>`),
      best: b ? `Kỷ lục: <b>${b}</b> điểm` : '',
      note: (window.speechSynthesis ? 'Cần bật âm lượng. ' : 'Máy này chưa có giọng đọc tiếng Trung nên trò này chưa chơi được. ')
        + 'Ghi kiểu Đài Loan: NT$1,250 · 下午 3:20 · 12/19（六）tháng trước ngày · 民國115年 · 0912-345-678 · (02)2345-6789 · biển số ABC-1234 (không có số 4, chữ I, O). Mã đọc từng chữ số, chữ cái đọc riêng theo giọng người Đài Loan (F 欸夫, R 阿爾, S 欸似, W 達布六, X 嚓…; đổi ở «Đọc chữ cái»), gạch nối đọc 槓. Dễ: số nhỏ, giờ chẵn/rưỡi, 週六, mã ngắn. Vừa: hàng trăm, phút chẵn 5, 12/19, số bàn 8 số. Khó: hàng ngàn có 零, 早上/中午/下午/晚上, kèm thứ, di động, mã có chữ cái. Rất khó: 萬, nói tắt 一千二 / 兩萬三, 差五分三點, 凌晨, giờ tàu xe 24 giờ, năm Dân Quốc, số máy lẻ 轉, đọc nhanh. Đáp án nhiễu do máy tráo chỗ hay nhầm: 一/七, 六/九, B/D/E/P, M/N, đảo hai ký tự. Câu sai gặp lại ở ván sau; câu đúng 7 ngày sau mới gặp lại.',
      duel: 'nums',
      go: () => playNums(G.nums.kind || 'mix', G.nums.lv || 2)
    });
  }

  function playNums(kind, lv) {
    const kinds = Object.keys(NUM_ZH), qs = [];
    /* Câu sai ván trước (G.nums.redo) ra đầu ván sau; câu đúng ghi vào G.seen.nums, 7 ngày không sinh lại câu đó. */
    const S = seenOf('nums'), qkey = (q) => q.k + lv + '|' + q.a, used = new Set();
    G.nums.redo = (G.nums.redo || []).filter((q) => q && q.a && NUM_ZH[q.k]);
    const redo = DUEL.on ? [] : shuffle(G.nums.redo.filter((q) => q.lv === lv && (kind === 'mix' || q.k === kind)));
    let bag = [];
    const nextKind = () => { if (kind !== 'mix') return kind; if (!bag.length) bag = shuffle(kinds.slice()); return bag.pop(); };
    const gen = () => {
      if (redo.length) { const q = redo.shift(); used.add(qkey(q)); qs.push(Object.assign({}, q, { d: shuffle(q.d.slice()), redo: 1 })); return; }
      const k = nextKind();
      let q;
      for (let t = 0; t < 25; t++) { q = Object.assign({ k, lv }, numQ(k, lv)); if (!used.has(qkey(q)) && !S[qkey(q)] && q.d.length === 3) break; }
      used.add(qkey(q)); qs.push(q);
    };
    const remember = (q, ok) => {
      const key = qkey(q);
      S[key] = [today(), ok ? 1 : 0]; duelTick(ok); note('nums', key, ok, { k: q.k, lv: q.lv, zh: q.zh, a: q.a, d: q.d, rate: q.rate });
      if (DUEL.on) { saveG(); return; }
      G.nums.redo = G.nums.redo.filter((x) => qkey(x) !== key);
      if (!ok) { G.nums.redo.push({ k: q.k, lv: q.lv, zh: q.zh, a: q.a, d: q.d, rate: q.rate }); G.nums.redo = G.nums.redo.slice(-60); }
      saveG();
    };
    let n = 0, score = 0, right = 0, streak = 0, lives = livesOf('nums');
    const L0 = lives, wrong = [];
    music('nums');
    function show() {
      if (!qs[n]) gen();
      const q = qs[n], opts = shuffle([q.a].concat(q.d));
      const vw = (o) => o.length + (o.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length;   // chữ Hán, ngoặc （） rộng gấp đôi
      let done = false, t0 = 0, ck = null;
      app.innerHTML = `<div class="gm-full ls-full nm-full v2">
        ${hudBar('nm-stop', [['Mạng', hearts(lives, L0)], ['Điểm', `<b>${score}</b>`], ['Chuỗi', `<b>${streak}</b>`, '', 'pt-streak' + (streak >= 3 ? ' hot' : '')]])}
        ${arena('nums', `${timeBar('nm-clock')}<div class="ls-stage"><button class="ls-ear" id="nm-play" aria-label="Nghe lại"><span class="ls-ring"></span><span class="ls-ring r2"></span>${ic('vol')}</button><span class="pt-step nm-kind">${esc(NUM_KIND[q.k])} · <span class="zh">${NUM_ZH[q.k]}</span>${q.redo ? ' · gặp lại' : ''}</span></div>
        <div class="nm-board" id="nm-board" aria-hidden="true"></div>
        <div class="ls-opts nm-opts${opts.some((o) => vw(o) > 16) ? ' one' : ''}" id="nm-opts">${opts.map((o, i) => `<button class="ls-opt nm-o" data-i="${i}"><span class="nm-v${vw(o) > 12 ? ' xl' : vw(o) > 7 ? ' long' : ''}">${esc(o)}</span></button>`).join('')}</div>
        `)}
        <div class="or-acts" id="nm-acts"><button class="btn" id="nm-slow">Nghe chậm</button></div>
      </div>`;
      fitFull();
      board(q.a, false);
      $('#nm-stop').addEventListener('click', () => stopRun(right || lives < L0, finish, viewNums));
      const play = (rate) => { const st = $('.ls-stage'); st.classList.remove('on'); void st.offsetWidth; st.classList.add('on'); speak(accent(q.zh), rate || q.rate); };
      $('#nm-play').addEventListener('click', () => play());
      $('#nm-slow').addEventListener('click', () => play(0.55));
      setTimeout(() => sayNo(n + 1, () => { if (!$('#nm-clock') || ck || done) return; play(); t0 = gnow(); ck = clock('nm-clock', TIME.nums(lv, q.k), () => pick(null)); }), 350);
      $('#nm-opts').addEventListener('click', (e) => { const el = e.target.closest('.nm-o'); if (el && t0) pick(el); });
      function pick(el) {
        if (done) return; done = true; if (ck) ck.stop();
        const o = el ? opts[+el.dataset.i] : null, ok = o === q.a, fast = gnow() - t0 < 5000;
        $$('.nm-o').forEach((x) => x.classList.add(opts[+x.dataset.i] === q.a ? 'hit' : 'off'));
        if (!ok && el) el.classList.add('wrong');
        sfx(ok ? 'ok' : 'bad');
        board(q.a, true);
        deskPush(q.a, NUM_KIND[q.k] || '', ok);
        remember(q, ok);
        if (ok) { right++; streak++; score += 10 + (fast ? 5 : 0) + Math.min(streak - 1, 5) * 2; } else { streak = 0; wrong.push([q, o]); lives--; lifeUI(lives, L0); }
        const go = lives > 0;
        $('#nm-acts').innerHTML = endBtn('nm-next', go, true);
        $('#nm-next').addEventListener('click', () => { if (go) { n++; show(); } else finish(); });
        sayAns(accent(q.zh)); if (ok || !retap('#nm-next', '#nm-opts .hit')) autoNext('#nm-next', go, ok);
      }
    }
    /* Bảng giờ lật số ở sân ga (người dùng 2026-12-19: nền động theo lúc chơi): vào câu mới các ô số lật rào rào rồi dừng
       ở dấu ?, trả lời xong lật ra đáp án đúng. Ký tự không phải số, không phải chữ cái của mã (: / NT$ （六） …) đứng yên. */
    function board(text, reveal) {
      const el = $('#nm-board'); if (!el) return;
      const ch = Array.from(text), dg = (c) => /[0-9A-Z]/.test(c) && !/^NT\$/.test(text.slice(0, 3)) || /[0-9]/.test(c);   // mã có chữ cái: chữ cái cũng che
      el.className = 'nm-board' + (ch.length > 11 ? ' xs' : ch.length > 8 ? ' s' : '') + (reveal ? ' on' : '');
      el.innerHTML = ch.map((c) => (c === ' ' ? '<span class="nm-gap"></span>' : `<span class="nm-f${dg(c) ? '' : ' sep'}"><b>${dg(c) && !reveal ? '?' : esc(c)}</b></span>`)).join('');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      $$('.nm-f:not(.sep)', el).forEach((f, i) => {
        const b = f.firstChild, fin = b.textContent, steps = 5 + i * 2;
        let k = 0;
        const t = setInterval(() => {
          if (!b.isConnected) { clearInterval(t); return; }
          f.classList.remove('fl'); void f.offsetWidth; f.classList.add('fl');
          k++; b.textContent = k >= steps ? fin : /[A-Z]/.test(fin) ? LET[Math.floor(Math.random() * LET.length)] : String(Math.floor(Math.random() * 10));
          if (k >= steps) clearInterval(t);
        }, 60);
      });
    }
    function finish() {
      lastSong = null; Music.stop();
      const key = kind + lv, prev = G.nums.best[key] || 0, rec = score > prev;
      if (rec) G.nums.best[key] = score; scoreRun('nums', key, score); saveG();
      resultScreen({
        zh: '數', c: 3, big: String(score), stars: starsN(right), win: rec,
        sub: `Đúng ${right} câu · ${rec ? (prev ? 'Kỷ lục mới!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + prev}`,
        again: () => playNums(kind, lv), home: '#/nums', homeLabel: 'Đổi loại số',
        listTitle: 'Số nghe nhầm', listNote: wrong.length ? 'Chạm loa để nghe lại.' : 'Không nghe nhầm câu nào.',
        list: wrong.map(([q, o]) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh no-tone">${esc(q.zh)}</div><div class="note">= ${esc(q.a)}${o ? ' · bạn chọn ' + esc(o) : ' · hết giờ'}</div></div>${sayBtn(accent(q.zh))}</div>`).join('') || ' '
      });
    }
    show();
  }

  /* =====================================================================
     反 Trái nghĩa / đồng nghĩa (v4.9.0)
     Cho một từ, chọn từ trái nghĩa (大 → 小) hoặc đồng nghĩa (高興 → 快樂). Mỗi lượt 12 câu.
     Ở chế độ Trái nghĩa có cài từ đồng nghĩa làm bẫy, và ngược lại.
     ===================================================================== */
  const OPP_KIND = { t: 'Trái nghĩa', g: 'Đồng nghĩa', mix: 'Ngẫu nhiên' };
  function viewOpp() {
    G.opp = G.opp || { lv: 2, kind: 't', best: {} };
    const key = () => (G.opp.kind || 't') + (G.opp.lv || 2), b = G.opp.best[key()];
    startScreen({
      life: 'opp', zh: '反', c: 1, title: 'Trái nghĩa, đồng nghĩa', desc: 'Cho một từ, chọn nhanh từ trái nghĩa (大 → 小) hoặc đồng nghĩa (高興 → 快樂). Đúng và kịp giờ thì chơi tiếp không giới hạn; sai hoặc hết giờ mất một mạng, hết mạng là hết ván.',
      opts: [
        { id: 'kind', label: 'Tìm từ', items: Object.entries(OPP_KIND), cur: G.opp.kind || 't', set: (v) => { G.opp.kind = v; } },
        { id: 'lv', label: 'Cấp TOCFL', items: [1, 2, 3, 4, 5, 6, 7].map((n) => [n, TOC[n]]), cur: G.opp.lv || 2, set: (v) => { G.opp.lv = +v; } }
      ],
      time: () => `Mỗi câu <b>${TIME.opp(G.opp.lv || 2, G.opp.kind || 't')} giây</b>`,
      best: b ? `Kỷ lục: <b>${b}</b> điểm` : '',
      note: `${DATA.drill.fan.pairs.filter((p) => p.k === 't').length} cặp trái nghĩa, ${DATA.drill.fan.pairs.filter((p) => p.k === 'g').length} cặp đồng nghĩa theo danh sách từ TOCFL cấp A1 đến C2+, do máy tự dò trong bộ từ vựng rồi Claude duyệt. Cấp cao có cả từ cấp thấp hơn. Ở chế độ Trái nghĩa có cài từ đồng nghĩa làm bẫy, và ngược lại. Từ sai vào Ôn tập. Máy tính: phím 1–4.`,
      duel: 'opp',
      go: () => playOpp(G.opp.kind || 't', G.opp.lv || 2)
    });
  }

  const oppMates = (h, k) => DATA.drill.fan.pairs.filter((p) => p.k === k && (p.a === h || p.b === h)).map((p) => (p.a === h ? p.b : p.a));
  // từ đồng nghĩa nối tiếp (公車 = 巴士 = 公共汽車) và trái nghĩa của chúng cũng là đáp án đúng, nên không bao giờ làm đáp án nhiễu
  const oppSyn = (h) => { const s = new Set([h]); for (const x of s) oppMates(x, 'g').forEach((y) => s.add(y)); return s; };
  const oppAccept = (h, k) => {
    const sy = oppSyn(h); if (k === 'g') { sy.delete(h); return [...sy]; }
    const r = new Set(); sy.forEach((x) => oppMates(x, 't').forEach((y) => oppSyn(y).forEach((z) => r.add(z)))); r.delete(h); return [...r];
  };
  // một câu hỏi: từ w, loại k (t trái nghĩa, g đồng nghĩa) → { a đáp án, ok mọi từ đúng, other bẫy, opts bốn ô }
  function oppAsk(w, k, lv) {
    const Wd = DATA.drill.fan.w, direct = oppMates(w, k), ok = oppAccept(w, k), other = oppMates(w, k === 't' ? 'g' : 't').filter((h) => !ok.includes(h));
    const a = shuffle(direct)[0], bad = new Set(ok.concat(w));
    // nhiễu không khó hơn cấp đang chơi, và không trùng một nghĩa nào với đáp án (hai từ gần nghĩa mà không ghép cặp thì dễ cãi nhau)
    const senses = (h) => Wd[h].vi.toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,]/).map((x) => x.trim()).filter(Boolean);
    const taken = new Set((k === 'g' ? [w, a] : [a]).flatMap(senses));
    const all = Object.keys(Wd).filter((h) => !bad.has(h) && Wd[h].lv <= Math.max(lv, 2) && !senses(h).some((x) => taken.has(x)));
    const sameLen = all.filter((h) => h.length === w.length);
    const pick = shuffle(other.filter((h) => !bad.has(h))).slice(0, 1);
    for (const src of [shuffle(sameLen), shuffle(all)]) for (const h of src) { if (pick.length >= 3) break; if (!pick.includes(h)) pick.push(h); }
    return { a, ok, other, opts: shuffle([a].concat(pick)) };
  }
  function playOpp(kind, lv) {
    const F = DATA.drill.fan, Wd = F.w;
    let pool = F.pairs.filter((p) => (kind === 'mix' || p.k === kind) && p.lv <= lv);
    const pk2 = (p) => p.k + p.a + '|' + p.b;
    const top = fresh('opp', pool.filter((p) => p.lv === lv), pk2), low = fresh('opp', pool.filter((p) => p.lv < lv), pk2);
    // câu mới / câu sai của cấp đang chọn trước, rồi cấp dưới; câu đúng trong 7 ngày chỉ dùng khi hết câu
    const isNew = (p) => { const r = seenOf('opp')[pk2(p)]; return !r || !r[1]; };
    const ord = top.filter(isNew).concat(low.filter(isNew), top.filter((p) => !isNew(p)), low.filter((p) => !isNew(p)));
    const qs = ord.map((p) => { const flip = Math.random() < .5; return { k: p.k, w: flip ? p.b : p.a, key: pk2(p) }; });
    if (kind === 'mix') shuffle(qs);
    let n = 0, score = 0, right = 0, streak = 0, lives = livesOf('opp');
    const L0 = lives, wrong = [];
    music('opp');
    /* Vòng quay ngày đêm (người dùng chọn phương án B, 2026-12-19). Luật nền (người dùng, 2026-12-19): câu hỏi TRÁI NGHĨA = trời tối,
       câu ĐỒNG NGHĨA = trời sáng. Chỉ khi loại câu đổi thì cả bầu trời
       chuyển qua hoàng hôn; mặt trời lặn sau dãy núi bên phải trong khi trăng mọc từ sau núi bên trái (và ngược lại).
       Mặt trời và trăng cùng cỡ, đứng đối xứng hai bên. Lớp núi (.op-mt) vẽ đè lên trên nên thân lặn thật sự khuất sau núi. */
    function sky(night, prev) {
      const ar = $('.gm-arena'); if (!ar) return;
      const W = innerWidth, H = innerHeight;
      const S = [W * 0.84, H * 0.4], M = [W * 0.16, H * 0.4];           // chỗ đứng khi ở trên trời
      const Sd = [W * 0.96, H * 0.62], Md = [W * 0.04, H * 0.62];        // chỗ khuất sau núi
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const st = [[6, 6], [18, 14], [30, 4], [44, 12], [58, 6], [70, 16], [84, 8], [94, 18], [12, 26], [36, 22], [64, 26], [88, 30], [50, 32], [24, 36]];
      ar.insertAdjacentHTML('afterbegin', `<div class="op-sky" aria-hidden="true">
        <div class="op-sk day"></div><div class="op-sk dusk"></div><div class="op-sk night"><div class="op-stars">${st.map(([x, t], k) => `<i style="left:${x}%;top:${t}%;animation-delay:${(k * .45).toFixed(2)}s"></i>`).join('')}</div></div>
        <i class="op-body op-sun"></i><i class="op-body op-moon"></i>
        <div class="op-mt day"></div><div class="op-mt night"></div></div>`);
      const sk = ar.querySelector('.op-sky'), sun = sk.querySelector('.op-sun'), moon = sk.querySelector('.op-moon');

      const at = (el, p) => { el.style.transform = `translate(${p[0]}px, ${p[1]}px)`; };
      const put = (n) => { sk.classList.toggle('is-night', n); at(sun, n ? Sd : S); at(moon, n ? M : Md); };
      put(prev);
      if (prev === night || still) { put(night); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => {
        sk.classList.toggle('is-night', night);
        const dur = 1800, ease = 'cubic-bezier(.45,0,.3,1)';
        const tf = (p) => ({ transform: `translate(${p[0]}px, ${p[1]}px)` });
        const mv = (el, a, b) => { const an = el.animate([tf(a), tf(b)], { duration: dur, easing: ease, fill: 'forwards' }); an.finished.then(() => { at(el, b); an.cancel(); }, () => {}); };
        mv(sun, night ? S : Sd, night ? Sd : S);
        mv(moon, night ? Md : M, night ? M : Md);
        sk.querySelector('.op-sk.dusk').animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: dur, easing: 'ease-in-out' });
      }));
    }
    function show() {
      const q = qs[n], W0 = Wd[q.w], { a, ok, other, opts } = oppAsk(q.w, q.k, lv);
      let done = false;
      app.innerHTML = `<div class="gm-full ls-full v2">
        ${hudBar('op-stop', [['Mạng', hearts(lives, L0)], ['Điểm', `<b>${score}</b>`], ['Chuỗi', `<b>${streak}</b>`, '', 'pt-streak' + (streak >= 3 ? ' hot' : '')]])}
        ${arena('opp', `${timeBar('op-clock')}
          <div class="op-q"><div class="op-k"><span class="pt-step">${esc(OPP_KIND[q.k])}</span>${lvTag(W0.lv)}</div><div class="op-word"><span class="zh no-tone">${esc(q.w)}</span></div>
          <div class="py-line">${esc(W0.py)}</div><div class="note">${esc(W0.vi)}</div></div>
          <div id="op-out"></div>
          <div class="ls-opts" id="op-opts">${opts.map((o, i) => `<button class="ls-opt op-o" data-i="${i}" style="--len:${o.length}"><span class="zh no-tone">${esc(o)}</span><span class="ls-py py-line">${esc(Wd[o].py)}</span></button>`).join('')}</div>`)}
        <div class="or-acts" id="op-acts"></div>
      </div>`;
      fitFull();
      sky(q.k === 't', n ? qs[n - 1].k === 't' : q.k === 't');
      $('#op-stop').addEventListener('click', () => stopRun(right || lives < L0, finish, viewOpp));
      const t0 = gnow();
      const ck = clock('op-clock', TIME.opp(lv, kind), () => pick2(-1));
      sayNo(n + 1);
      function pick2(i) {
        if (done) return; done = true; ck.stop();
        const o = i >= 0 ? opts[i] : null, good = ok.includes(o), fast = gnow() - t0 < 4000;
        $$('.op-o').forEach((x) => x.classList.add(opts[+x.dataset.i] === a ? 'hit' : 'off'));
        if (i >= 0 && !good) $(`.op-o[data-i="${i}"]`).classList.add('wrong');
        sfx(good ? 'ok' : 'bad');
        mark('opp', q.key, good);
        if (good) { right++; streak++; score += 10 + (fast ? 5 : 0) + Math.min(streak - 1, 5) * 2; }
        else { streak = 0; lives--; lifeUI(lives, L0); wrong.push([q, a, o]); }
        const trap = o && other.includes(o) ? ` ${esc(o)} là từ ${q.k === 't' ? 'đồng nghĩa' : 'trái nghĩa'}, không phải ${q.k === 't' ? 'trái nghĩa' : 'đồng nghĩa'}.` : '';
        $('#op-out').innerHTML = `<div class="card or-out ${good ? 'ok' : 'bad'}"><b>${good ? 'Đúng rồi!' : o ? 'Chưa đúng.' : 'Hết giờ.'}</b>${trap}
          <div class="op-pair"><span class="zh no-tone">${esc(q.w)}</span><span class="op-sym">${q.k === 't' ? '↔' : '≈'}</span><span class="zh no-tone">${esc(a)}</span></div>
          <p class="note">${lvTag(W0.lv)}${esc(q.w)}: ${esc(W0.vi)}</p><p class="note">${lvTag(Wd[a].lv)}${esc(a)}: ${esc(Wd[a].vi)}</p></div>`;
        sayAns(q.w + '，' + a);
        const go = lives > 0 && n + 1 < qs.length;
        $('#op-acts').innerHTML = endBtn('op-next', go, true);
        $('#op-next').addEventListener('click', go ? next : finish);
        if (good || !retap('#op-next', '#op-opts .hit')) autoNext('#op-next', go, good);
        showIn($('#op-out'));
      }
      $('#op-opts').addEventListener('click', (e) => { const b = e.target.closest('.op-o'); if (b) pick2(+b.dataset.i); });
      keyOpp = (e) => { const k = optIdx(e, 4); if (k >= 0) pick2(k); };
    }
    let keyOpp = null;
    const keyH = (e) => { if (keyOpp) keyOpp(e); };
    document.addEventListener('keydown', keyH);
    cleanup = () => document.removeEventListener('keydown', keyH);
    function next() { n++; if (n < qs.length) show(); else finish(); }
    function finish() {
      document.removeEventListener('keydown', keyH); cleanup = null; lastSong = null; Music.stop();
      const key = kind + lv, prev = G.opp.best[key] || 0, rec = score > prev;
      if (rec) G.opp.best[key] = score; scoreRun('opp', key, score); saveG();
      resultScreen({
        zh: '反', c: 1, big: String(score), stars: starsN(right), win: rec,
        sub: `Đúng ${right} câu · ${rec ? (prev ? 'Kỷ lục mới!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + prev}`,
        again: () => playOpp(kind, lv), home: '#/opp', homeLabel: 'Đổi cấp',
        listTitle: 'Cặp cần ôn', listNote: wrong.length ? 'Ván sau sẽ hỏi lại các cặp này trước.' : 'Không sai câu nào.',
        list: wrong.map(([q, a]) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh no-tone">${esc(q.w)} ${q.k === 't' ? '↔' : '≈'} ${esc(a)}</div><div class="py-line">${esc(Wd[q.w].py)} · ${esc(Wd[a].py)}</div><div class="note">${esc(Wd[q.w].vi)} · ${esc(Wd[a].vi)}</div></div>${sayBtn(q.w + '，' + a)}</div>`).join('') || ' '
      });
    }
    if (!qs.length) { viewOpp(); return; }
    show();
  }

  /* =====================================================================
     1 · 聲調 Bắt thanh điệu
     Một từ rơi từ trên xuống. Bấm thanh của từng chữ theo thứ tự (1 2 3 4, ˙ = thanh nhẹ).
     Đúng hết → nổ chữ, cộng điểm, chuỗi đúng nhân điểm. Sai hoặc chạm đáy → mất một mạng. Hết mạng là xong.
     ===================================================================== */
  const TMARK = { 1: 'ˉ', 2: 'ˊ', 3: 'ˇ', 4: 'ˋ', 5: '˙' };
  /* Dấu thanh vẽ bằng nét đậm (v4.0.1, người dùng muốn dấu to rõ): 1 ngang, 2 lên, 3 chữ V, 4 xuống, nhẹ = chấm. */
  const TPATH = { 1: '<path d="M8 24H40"/>', 2: '<path d="M11 37L37 11"/>', 3: '<path d="M9 13L24 35L39 13"/>', 4: '<path d="M11 11L37 37"/>', 5: '<circle cx="24" cy="24" r="6.5" fill="currentColor" stroke="none"/>' };
  const tmark = (t) => `<svg class="tm t${t}" viewBox="0 0 48 48" aria-hidden="true">${TPATH[t]}</svg>`;
  const keyFace = (t) => (G.tones.keys === 'num' ? `<b class="${t === 5 ? 'zh' : ''}">${t === 5 ? '輕' : t}</b>` : tmark(t));
  const LV_NAME = { 1: 'Cấp 1', 2: 'Cấp 2', 3: 'Cấp 3', 4: 'Cấp 4' };
  function viewTones() {
    startScreen({
      life: 'tones', zh: '聲', c: 3, title: 'Bắt thanh điệu', desc: 'Chữ rơi từ trên xuống. Bấm thanh của từng chữ theo thứ tự trước khi chữ chạm vạch đỏ.',
      opts: [
        { id: 'lv', label: 'Cấp TOCFL', items: LV7, cur: G.tones.lv || 2, set: (v) => { G.tones.lv = +v; } },
        { id: 'keys', label: 'Phím hiện', items: [['mark', 'Dấu thanh'], ['num', 'Số']], cur: G.tones.keys || 'mark', set: (v) => { G.tones.keys = v; } }
      ],
      time: () => "Giờ = tốc độ rơi: cấp càng cao chữ rơi càng nhanh, và nhanh dần trong ván",
      best: G.tones.best ? `Kỷ lục <b>${G.tones.best}</b> điểm` : '',
      note: 'Cấp theo danh sách từ TOCFL (1–2 ≈ A, 3–4 ≈ B1). Máy tính: phím số 1–5.',
      duel: 'tones',
      go: () => loadThen(needLv(G.tones.lv || 2), () => playTones(G.tones.lv || 2), 'Chưa Tải Được Từ Cấp C.')
    });
  }

  function playTones(lv) {
    const pool = fresh('tones', DATA.tones.filter((w) => w.lv <= lv && w.hz.length <= 3 && (w.lv === lv || Math.random() < 0.35)), (w) => w.hz);
    let i = 0, score = 0, combo = 0, lives = livesOf('tones'), L0 = lives, done = 0, cur = null, pos = 0, last = 0, raf = 0, over = false, pause = 0;
    const missed = [];
    SONGS.tones.bpm = SONGS.tones.base; music('tones');
    app.innerHTML = `<div class="gm-full tn-full v2">
      ${hudBar('tn-stop', [['Mạng', hearts(lives, L0)], ['Điểm', '<b id="tn-score">0</b>'], ['Chuỗi', '<b id="tn-combo">0</b>']])}
      ${arena('tones', `${Scene.html('tones')}<div class="tn-stage" id="tn-stage"><div class="tn-line"></div>
        <div class="tn-word" id="tn-word"><div class="tn-hz" id="tn-hz"></div><div class="tn-slots" id="tn-slots"></div></div><div class="tn-flash" id="tn-flash"></div></div>
      <div class="tn-pad" id="tn-pad">${[1, 2, 5, 3, 4].map((t) => `<button class="tn-key k${t} t${t}" data-t="${t}" aria-label="${t === 5 ? 'Thanh nhẹ' : 'Thanh ' + t}">${keyFace(t)}</button>`).join('')}</div>`)}
    </div>`;
    fitFull();
    const stage = $('#tn-stage'), word = $('#tn-word'); Scene.at(stage);
    const speed = () => 0.012 + Math.min(done, 40) * 0.0003 + (Math.min(lv, 4) - 1) * 0.001; // % chiều cao mỗi ms: lúc đầu ~8 giây mới chạm đáy, sau 40 từ còn ~4 giây
    function next() {
      if (i >= pool.length) i = 0;
      cur = { w: pool[i++], k: 0 };
      pos = 0; word.style.transform = 'translateY(0)';
      $('#tn-hz').textContent = cur.w.hz;
      $('#tn-slots').innerHTML = cur.w.hz.split('').map(() => '<i></i>').join('');
      word.classList.remove('pop', 'hit');
      word.style.setProperty('--x', (6 + Math.random() * 40).toFixed(1) + '%');
    }
    function flash(html) { const f = $('#tn-flash'); f.className = 'tn-flash show'; f.innerHTML = html; }
    // chữ và dấu tô màu theo thanh đúng của từng chữ
    const toneHz = (w) => w.hz.split('').map((c, k) => `<span class="t${w.tn[k]}">${esc(c)}</span>`).join('');
    const toneMarks = (w) => w.tn.split('').map((t) => tmark(+t)).join('');
    function reveal() { $('#tn-hz').innerHTML = toneHz(cur.w); }
    const TN = { 1: 'thanh 1', 2: 'thanh 2', 3: 'thanh 3', 4: 'thanh 4', 5: 'thanh nhẹ' };
    const why = (t, want) => 'Bạn chọn ' + TN[t] + ', đúng là ' + TN[want] + '.';
    function loseLife(why) {
      lives--; combo = 0; lifeUI(lives, L0); $('#tn-combo').textContent = 0; Scene.light(0);
      const w = cur.w;
      mark('tones', w.hz, false);
      if (!missed.find((m) => m.hz === w.hz)) { missed.push(w); }
      reveal();
      flash(`<span class="tn-fl"><span class="zh">${toneHz(w)}</span><span class="tn-ms">${toneMarks(w)}</span></span><span class="tn-py">${esc(w.py)}</span><span class="note">${esc(why)}</span>`);
      word.classList.add('hit');
      sayAns(w.hz, 1); pause = voiceOn() ? 1400 : 1100;
      if (lives <= 0) { over = true; finishIn(900, finish); }
    }
    function press(t) {
      if (!cur || pause > 0 || over) return;
      const k = $(`#tn-pad [data-t="${t}"]`); k.classList.add('down'); setTimeout(() => k.classList.remove('down'), 120);
      const want = +cur.w.tn[cur.k];
      const slot = $$('#tn-slots i')[cur.k];
      slot.innerHTML = tmark(t); slot.className = 'on';
      if (t !== want) { slot.classList.add('x'); sfx('bad'); loseLife(why(t, want)); return; }
      sfx('tap');
      cur.k++;
      if (cur.k >= cur.w.hz.length) {
        combo++; done++; mark('tones', cur.w.hz, true);
        const gain = 10 * cur.w.hz.length * Math.min(1 + Math.floor(combo / 5), 4);
        score += gain;
        Music.tempo(1 + Math.min(done, 40) * 0.006); // tới 40 từ thì nhạc nhanh hơn ~24%
        $('#tn-score').textContent = score; $('#tn-combo').textContent = combo; Scene.light(combo);
        reveal(); word.classList.add('pop'); sfx('ok');
        flash(`<span class="tn-fl"><span class="zh">${toneHz(cur.w)}</span><span class="tn-ms">${toneMarks(cur.w)}</span></span><span class="tn-py">${esc(cur.w.py)}</span><span class="note">${esc(cur.w.vi || '')} · +${gain}</span>`);
        if (combo % 5 === 0 && combo) stage.classList.add('fire'); else stage.classList.remove('fire');
        sayAns(cur.w.hz, 1); pause = voiceOn() ? 900 : 520;   // đủ để nghe hết từ trước khi từ kế rơi
      }
    }
    function loop(ts) {
      if (over) return;
      const dt = last ? Math.min(ts - last, 50) : 0; last = ts;
      if (pause > 0) {
        pause -= dt;
        if (pause <= 0) { $('#tn-flash').className = 'tn-flash'; if (!over) next(); }
      } else if (cur) {
        pos += speed() * dt;
        word.style.transform = `translateY(${(pos / 100 * Math.max(0, stage.clientHeight - word.offsetHeight - 8)).toFixed(1)}px)`;
        if (pos >= 100) { sfx('bad'); loseLife('Chữ chạm vạch đỏ.'); }
      }
      raf = requestAnimationFrame(loop);
    }
    const onKey = (e) => { const k = optIdx(e, 5); if (k >= 0) press(k + 1); };
    $('#tn-pad').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-t]'); if (b) { e.preventDefault(); press(+b.dataset.t); } });
    document.addEventListener('keydown', onKey);
    $('#tn-stop').addEventListener('click', () => { over = true; finish(); });
    cleanup = () => { over = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); };
    next(); raf = requestAnimationFrame(loop);

    function finish() {
      if (cleanup) { cleanup(); cleanup = null; }
      lastSong = null; Music.stop();
      const prev = G.tones.best || 0, rec = score > prev;
      if (rec) G.tones.best = score;
      if (score > (G.tones.bl[lv] || 0)) G.tones.bl[lv] = score;
      scoreRun('tones', String(G.tones.lv || 2), score);
      G.tones.runs = (G.tones.runs || 0) + 1; saveG();
      resultScreen({
        zh: '聲', c: 3, big: String(score), win: rec,
        sub: `${done} từ đúng · ${rec ? (prev ? 'Phá kỷ lục cũ ' + prev + '!' : 'Kỷ lục đầu tiên!') : (G.tones.best ? 'Kỷ lục: ' + G.tones.best : 'Chưa có kỷ lục, thử lại nha!')}`,
        again: () => playTones(lv),
        listTitle: 'Từ cần ôn', listNote: 'Ván sau sẽ hỏi lại các từ này trước.',
        list: missed.map((w) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${w.hz.split('').map((ch, k) => `<span class="t${w.tn[k]}">${esc(ch)}</span>`).join('')}</div><div class="py-line">${esc(w.py)}</div>${w.vi ? `<div class="note">${lvTag(w.lv)}${esc(w.vi)}</div>` : ''}</div>${sayBtn(w.hz)}</div>`).join('')
      });
    }
  }

  /* =====================================================================
     3 · 排句 Xếp câu
     8 câu mỗi lượt, lấy từ câu ví dụ của các điểm ngữ pháp. Bấm mảnh để đưa lên dòng trả lời, bấm lại để gỡ.
     Sai → hiện câu đúng, câu đó gặp lại ở ván sau.
     ===================================================================== */
  const LVS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'C2+'];
  function viewOrder() {
    startScreen({
      life: 'order', zh: '句', c: 1, title: 'Xếp câu', desc: 'Bấm mảnh từ để bắn gạch lên, xếp thành câu đúng nghĩa. Đúng và kịp giờ thì chơi tiếp không giới hạn; sai hoặc hết giờ mất một mạng, hết mạng là hết ván.',
      opts: [{ id: 'lv', label: 'Cấp ngữ pháp', items: [['all', 'Tất cả']].concat(LVS.map((x) => [x, x])), cur: G.order.lv || 'all', set: (v) => { G.order.lv = v; } },
        { id: 'color', label: 'Màu gạch', items: [['multi', 'Nhiều màu'], ['c0', 'Đỏ'], ['c1', 'Ngọc'], ['c2', 'Vàng'], ['c3', 'Lam']], cur: G.order.color || 'multi', set: (v) => { G.order.color = v; } }],
      best: G.order.best ? `Kỷ lục: <b>${G.order.best}</b> câu` : '',
      time: () => `Giờ mỗi câu theo số mảnh: <b>${OTIME[G.order.lv] || 5} giây</b> mỗi mảnh + 8 giây`,
      note: `${DATA.sents.length} câu từ ${new Set(DATA.sents.map((s) => s.g)).size} điểm ngữ pháp. Câu sai sẽ gặp lại ở ván sau.`,
      duel: 'order',
      go: () => playOrder(G.order.lv || 'all')
    });
  }

  function playOrder(lv) {
    let pool = DATA.sents.filter((s) => lv === 'all' || s.lv === lv);
    // mỗi điểm ngữ pháp một câu trước, hết thì mới tới câu thứ hai của cùng điểm; câu vừa làm đúng trong 7 ngày luôn đứng sau câu chưa gặp (2.44.0)
    const deal = () => {
      const S = seenOf('order'), d = today(), old = (s) => { const r = S[s.zh]; return !!(r && r[1] && d - r[0] < REST); };
      const ord = fresh('order', pool, (s) => s.zh), seen = new Set(), neu = ord.filter((s) => !old(s));
      const one = neu.filter((s) => (seen.has(s.g) ? false : seen.add(s.g)));
      return one.concat(neu.filter((s) => !one.includes(s)), ord.filter(old));
    };
    const qs = deal();
    let n = 0, right = 0, lives = livesOf('order');
    const L0 = lives, wrong = [];
    music('order');
    function show() {
      const s = qs[n];
      let bag = shuffle(s.tiles.map((t, k) => ({ k, zh: t[0], py: k ? t[1] : t[1].charAt(0).toLowerCase() + t[1].slice(1) }))); // mảnh đầu câu không lộ chữ hoa
      // tránh trường hợp xáo xong vẫn đúng thứ tự
      if (bag.map((t) => t.zh).join('') === s.tiles.map((t) => t[0]).join('') && bag.length > 1) bag.push(bag.shift());
      const ans = [];
      let done = false;
      app.innerHTML = `<div class="gm-full or-full v2">
        ${hudBar('or-stop', [['Mạng', hearts(lives, L0)], ['Câu', `<b>${n + 1}</b>`], ['Đúng', `<b id="pt-r">${right}</b>`]])}
        ${arena('order', `${Scene.html('order', Scene.lit(right))}${timeBar('or-clock')}<div class="card or-q" id="or-q"><p class="or-vi">${esc(s.vi)}</p><p class="note or-pat">${lvTag(s.lv)}${esc(s.pat)}</p></div>
        <div class="or-well" id="or-well"></div>
        <div class="or-bag" id="or-bag"></div>`)}
        <div class="or-acts" id="or-acts"><button class="btn" id="or-clear">Xóa hết</button><button class="btn primary" id="or-check" disabled>Kiểm tra</button></div>
      </div>`;
      fitFull(); Scene.at($('#or-well'));
      $('#or-stop').addEventListener('click', () => stopRun(right || lives < L0, finish, viewOrder));
      // màu gạch cố định theo mảnh (không theo chỗ đứng) để gạch giữ màu khi bay lên/rơi xuống
      const tile = (t, where) => t.py
        ? `<button class="or-tile ${G.order.color && G.order.color !== 'multi' ? G.order.color : 'c' + (t.k % 4)}" data-i="${t.k}" data-w="${where}"><span class="zh">${esc(t.zh)}</span><span class="py-line">${esc(t.py)}</span></button>`
        : `<button class="or-tile pu" data-i="${t.k}" data-w="${where}" aria-label="Dấu ${esc(t.zh)}"><span class="zh">${esc(t.zh)}</span></button>`; // gạch dấu câu
      function draw() {
        $('#or-well').innerHTML = ans.length ? ans.map((t) => tile(t, 'a')).join('') : '<span class="or-hint">Bấm mảnh bên dưới, gạch sẽ bắn lên và xếp theo thứ tự câu. Dấu câu cũng là một gạch. Kéo gạch đã xếp để đổi chỗ.</span>';
        $('#or-bag').innerHTML = bag.map((t) => tile(t, 'b')).join('');
        $('#or-check').disabled = bag.length > 0;
      }
      draw();
      // giữ chỗ cho đống mảnh từ đầu để khung xếp và chân trời đứng yên cả câu (máy thấp thì để khung xếp nở ra)
      if (innerHeight > 740) $('#or-bag').style.minHeight = $('#or-bag').offsetHeight + 'px';
      /* Gạch bay: nhớ chỗ cũ, vẽ lại, rồi cho gạch ở chỗ mới bay từ chỗ cũ tới (bắn lên thì vượt quá một chút rồi đáp xuống). */
      function fly(id, from, up) {
        const el = $(`.or-tile[data-i="${id}"]`); if (!el || !el.animate) return;
        const to = el.getBoundingClientRect();
        const dx = from.left - to.left, dy = from.top - to.top;
        el.animate(up
          ? [{ transform: `translate(${dx}px,${dy}px) scale(.9) rotate(-6deg)` }, { transform: 'translate(0,-14px) scale(1.08) rotate(2deg)', offset: .7 }, { transform: 'none' }]
          : [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'translate(0,6px)', offset: .8 }, { transform: 'none' }],
        { duration: up ? 380 : 280, easing: 'cubic-bezier(.2,.8,.25,1)' });
        if (up) setTimeout(() => { sfx('land'); const w = $('#or-well'); if (w) { w.classList.remove('thud'); void w.offsetWidth; w.classList.add('thud'); } }, 300);
      }
      let dragged = 0;   // vừa kéo xong thì bỏ qua cú click đi kèm
      const move = (e) => {
        const b = e.target.closest('.or-tile'); if (!b || done) return;
        if (Date.now() - dragged < 350) return;
        const up = b.dataset.w === 'b';
        const from = up ? bag : ans, to = up ? ans : bag;
        const idx = from.findIndex((t) => String(t.k) === b.dataset.i);
        const r = b.getBoundingClientRect();
        to.push(from.splice(idx, 1)[0]); draw(); fly(b.dataset.i, r, up); sfx('tap');
      };
      /* v5.16.0 (người dùng 2026-12-21): gạch đã xếp trong khung kéo thả được để đổi chỗ. Kéo quá 8 px mới tính là kéo
         (bấm nhẹ vẫn trả gạch xuống như cũ); gạch khác dạt ra nhường chỗ; thả ra ngoài khung, xuống đống mảnh = trả gạch về. */
      $('#or-well').addEventListener('pointerdown', (e) => {
        const el = e.target.closest('.or-tile'); if (!el || done || e.button > 0) return;
        const well = $('#or-well'), x0 = e.clientX, y0 = e.clientY;
        let on = false, gx = 0, gy = 0, ghost = null;
        const flip = (fn) => {   // các gạch khác trượt mượt sang chỗ mới
          const others = [...well.querySelectorAll('.or-tile')].filter((t) => t !== el);
          const before = new Map(others.map((t) => [t, t.getBoundingClientRect()]));
          fn();
          others.forEach((t) => { const a = before.get(t), b = t.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
            if ((dx || dy) && t.animate) t.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 180, easing: 'cubic-bezier(.2,.8,.25,1)' }); });
        };
        // gạch "ma" nổi trên cả trang theo ngón tay (không bị khung cắt); gạch thật mờ đi, giữ chỗ trong khung
        const place = (x, y) => { ghost.style.transform = `translate(${x - gx}px,${y - gy}px) scale(1.08)`; };
        const mv = (ev) => {
          if (!on) {
            if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
            on = true; const r = el.getBoundingClientRect(); gx = x0 - r.left; gy = y0 - r.top;
            ghost = el.cloneNode(true); ghost.classList.add('drag'); ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
            document.body.appendChild(ghost); el.classList.add('ph');
          }
          ev.preventDefault();
          place(ev.clientX, ev.clientY);
          // chỗ chèn: gạch đầu tiên (theo thứ tự đọc) có tâm nằm sau ngón tay
          const others = [...well.querySelectorAll('.or-tile')].filter((t) => t !== el);
          const tgt = others.find((t) => { const r = t.getBoundingClientRect(), cy = r.top + r.height / 2;
            return ev.clientY < r.top ? true : ev.clientY <= r.bottom && ev.clientX < r.left + r.width / 2 && Math.abs(ev.clientY - cy) < r.height; });
          const next = tgt || null;
          if (el.nextElementSibling !== next && next !== el) flip(() => well.insertBefore(el, next));
        };
        const up = (ev) => {
          document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
          if (!on) return;
          dragged = Date.now();
          const from = ghost.getBoundingClientRect(); ghost.remove();
          const wr = well.getBoundingClientRect(), out = ev.type === 'pointerup' && (ev.clientY > wr.bottom + 12 || ev.clientY < wr.top - 40);
          const order = [...well.querySelectorAll('.or-tile')].map((t) => t.dataset.i);
          ans.sort((a, b) => order.indexOf(String(a.k)) - order.indexOf(String(b.k)));
          if (out) { const i = ans.findIndex((t) => String(t.k) === el.dataset.i); bag.push(ans.splice(i, 1)[0]); }
          draw();
          const nel = $(`.or-tile[data-i="${el.dataset.i}"]`);
          if (nel && nel.animate) { const r = nel.getBoundingClientRect(); nel.animate([{ transform: `translate(${from.left - r.left}px,${from.top - r.top}px) scale(1.08)` }, { transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.2,.8,.25,1)' }); }
          sfx(out ? 'tap' : 'land');
        };
        document.addEventListener('pointermove', mv, { passive: false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      });
      $('#or-well').addEventListener('click', move);
      $('#or-bag').addEventListener('click', move);
      $('#or-clear').addEventListener('click', () => { if (done) return; while (ans.length) bag.push(ans.shift()); draw(); });
      const ck = clock('or-clock', TIME.order(lv === 'all' ? s.lv : lv, s.tiles.length), () => check(true));
      sayNo(n + 1);
      $('#or-check').addEventListener('click', () => check(false));
      function check(late) {
        if (done) return; done = true; ck.stop();
        const got = ans.map((t) => t.zh).join('');
        // câu có nhiều cách xếp đúng: s.alt (tools/build_games.py ALT)
        const ok = !bag.length && (got === s.tiles.map((t) => t[0]).join('') || (s.alt || []).includes(got));
        sfx(ok ? 'ok' : 'bad');
        mark('order', s.zh, ok);
        if (ok) { right++; $('#pt-r').textContent = right; } else { lives--; lifeUI(lives, L0); wrong.push(s); }
        $('#or-well').classList.add(ok ? 'right' : 'wrong');
        // khung đáp án thay chỗ đống mảnh, nút "Câu tiếp" vẫn ở dưới cùng
        Scene.light(right); const bh = $('#or-bag').offsetHeight;
        $('#or-bag').outerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}" style="min-height:${bh}px"><b>${ok ? 'Đúng rồi!' : late ? 'Hết giờ. Câu đúng là:' : 'Chưa đúng. Câu đúng là:'}</b>
          <div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(s.zh)}</div><div class="py-line">${esc(s.tiles.map((t) => t[1]).filter(Boolean).join(' '))}</div><div class="note">${esc(s.t)}</div></div>${sayBtn(s.zh)}</div></div>`;
        const go = lives > 0;
        if (go && n + 1 >= qs.length) qs.push(...deal()); // hết kho thì chia lại, ván chỉ dừng khi hết mạng
        $('#or-acts').innerHTML = endBtn('or-next', go, true);
        const box = $('.or-full .ga-in'); if (box.scrollHeight > box.clientHeight + 2) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); // máy nhỏ, câu dài: cuộn tới đáp án
        sayAns(s.zh);
        $('#or-next').addEventListener('click', () => { if (go) { n++; show(); } else finish(); });
        autoNext('#or-next', go, ok);
      }
    }
    function finish() {
      lastSong = null; Music.stop();
      const prev = G.order.best || 0;
      if (right > prev) G.order.best = right;
      if (right > (G.order.bl[lv] || 0)) G.order.bl[lv] = right;
      scoreRun('order', String(G.order.lv || 'all'), right);
      G.order.done = (G.order.done || 0) + 1; saveG();
      resultScreen({
        zh: '句', c: 1, big: String(right), stars: starsN(right), win: right > prev,
        sub: `Đúng ${right} câu · ${right > prev ? (prev ? 'Kỷ lục mới!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + G.order.best + ' câu'}`,
        againLabel: 'Lượt mới', again: () => playOrder(lv),
        listTitle: 'Ngữ pháp cần ôn', listNote: 'Ván sau sẽ hỏi lại các câu này trước.',
        list: wrong.map((s) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(s.zh)}</div><div class="note">${esc(s.t)}</div></div>${sayBtn(s.zh)}</div>`).join('')
      });
    }
    show();
  }

  /* =====================================================================
     話 Giao tiếp (v5.16.0, thay 台北一日; người dùng 2026-12-21: chuyển thành giao tiếp, câu nối liền mạch, xáo trộn, phạm vi rộng)
     12 chủ đề đời sống, A1–B2 (games/data/talk.json, sinh bằng tools/build_talk.py). Mỗi cảnh là một cuộc trò chuyện liền mạch;
     mỗi ván bốc cách nói của người kia, câu đúng và hai câu nhiễu khác nhau, thứ tự đáp án xáo. Hết cảnh thì sang cảnh khác,
     chơi tới khi hết mạng. Câu sai gặp lại ở ván sau (fresh/mark theo từng lượt).
     ===================================================================== */
  const TALK_LV = [['all', 'Tất cả'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1'], ['C2', 'C2'], ['C2+', 'C2+']];
  /* v2.2: truyện nhập vai "Phố Nguyệt Hà" (games/talk.js) là trang đầu của Giao tiếp; bản 12 chủ đề tính giờ ở #/taipei/luyen.
     Bật bằng GAME_SITE.talk2; truyện nặng nên chỉ tải khi mở trò. */
  let talkP = null;
  const talkLoad = () => talkP || (talkP = Promise.all(['world/index.js', 'talk.js', 'talk.css'].map((u) => new Promise((ok, no) => {
    const css = u.endsWith('.css'), el = document.createElement(css ? 'link' : 'script');
    if (css) { el.rel = 'stylesheet'; el.href = dataUrl(u); } else { el.async = false; el.src = dataUrl(u); }
    el.onload = ok; el.onerror = () => no(new Error(u)); document.head.append(el);
  }))).catch((e) => { talkP = null; throw e; }));
  function viewStory() {
    let on = true, open = false; cleanup = () => { on = false; if (open) Talk.close(); };
    app.innerHTML = '<div class="boot" role="status"><span>Đang mở phố Nguyệt Hà…</span></div>';
    talkLoad().then(() => { if (!on) return; open = true; Talk.open({ app, G, SV, base: SITE.base, save: storySave, keep: storyKeep, music, sfx, lvTag, duck: (d) => Music.duck(d), opt: optIdx, key: (i) => kName(keysOf('g.o' + (i + 1))[0] || String(i + 1)) }); },
      () => { if (on) app.innerHTML = '<div class="card"><p>Chưa tải được truyện. Kiểm tra mạng rồi mở lại.</p><a class="btn" href="#/">Về sảnh</a></div>'; });
  }
  function viewTaipei(arg) {
    if (SITE.talk2 && arg !== 'luyen' && !DUEL.pend) { viewStory(); return; }
    G.talk = G.talk || { th: 'all', lv: 'all', best: {} }; G.talk.best = G.talk.best || {};
    const T = DATA.talk, b = G.talk.best[G.talk.lv];
    startScreen({
      life: 'talk', zh: '話', c: 3, title: 'Giao tiếp', desc: 'Trò chuyện với người Đài Loan trong đời sống hằng ngày: gọi món, thuê nhà, đi khám, ngân hàng, công việc… Chọn câu đáp hợp nhất để cuộc trò chuyện đi tiếp.',
      opts: [
        { id: 'th', label: 'Chủ đề', items: [['all', 'Tất cả']].concat(T.themes.map(([k, zh, vi]) => [k, zh + ' ' + vi])), cur: G.talk.th || 'all', set: (v) => { G.talk.th = v; } },
        { id: 'lv', label: 'Cấp TOCFL', items: TALK_LV, cur: G.talk.lv || 'all', set: (v) => { G.talk.lv = v; } }
      ],
      time: () => (G.talk.lv === 'all' ? 'Mỗi lượt 22–30 giây tùy cấp của cảnh' : `Mỗi lượt <b>${TIME.taipei(G.talk.lv)} giây</b>`),
      best: b ? `Kỷ lục ${G.talk.lv === 'all' ? 'Tất cả' : G.talk.lv}: <b>${b}</b> điểm` : '',
      note: `${T.sits.length} cuộc trò chuyện, ${T.sits.reduce((a, s) => a + s.turns.length, 0)} lượt. Mỗi ván người kia hỏi theo cách khác, câu đáp và câu nhiễu cũng đổi. Hết một cảnh thì sang cảnh mới, chơi tới khi hết mạng. Đúng được 10 điểm, cộng thêm theo thời gian còn lại (tối đa +10). Câu sai gặp lại ở ván sau. Máy tính: phím 1–3.`,
      go: () => playTalk(G.talk.th || 'all', G.talk.lv || 'all')
    });
  }

  function playTalk(th, lv) {
    const T = DATA.talk, TH = Object.fromEntries(T.themes.map((t) => [t[0], t]));
    let pool = T.sits.filter((s) => (th === 'all' || s.th === th) && (lv === 'all' || s.lv === lv));
    if (!pool.length) pool = T.sits.filter((s) => lv === 'all' || s.lv === lv);   // chủ đề chưa có cảnh ở cấp này → giữ cấp, đổi chủ đề
    if (!pool.length) pool = T.sits.filter((s) => th === 'all' || s.th === th);
    // cảnh có lượt sai trước, rồi cảnh chưa gặp, rồi cảnh đã gặp lâu nhất
    const S = seenOf('talk');
    const rank = (s) => { const v = s.turns.map((t, i) => S[s.id + ':' + i]); return v.some((x) => x && !x[1]) ? 0 : v.every((x) => !x) ? 1 : 2; };
    const last = (s) => Math.max(0, ...s.turns.map((t, i) => (S[s.id + ':' + i] || [0])[0]));
    const order = shuffle(pool).sort((a, b) => rank(a) - rank(b) || last(a) - last(b));
    let si = 0, ti = 0, score = 0, right = 0, streak = 0, done = 0, lives = livesOf('talk'), keyT = null;
    const L0 = lives, wrong = [];
    music('taipei');
    const pick1 = (a) => a[Math.floor(Math.random() * a.length)];
    app.innerHTML = `<div class="gm-full ls-full tk-full">
      ${hudBar('tk-stop', [['Mạng', hearts(lives, L0)], ['Điểm', '<b id="tk-s">0</b>'], ['Chuỗi', '<b id="tk-c">0</b>', 'tk-ck', 'pt-streak']])}
      ${arena('taipei', `<div class="tk-head" id="tk-head"></div><div class="tp-chat tk-chat" id="tk-chat"></div><div id="tk-ask"></div>`)}
      <div class="or-acts" id="tk-acts"></div>
    </div>`;
    fitFull();
    $('#tk-stop').addEventListener('click', finish);
    const keyH = (e) => { if (keyT) keyT(e); };
    document.addEventListener('keydown', keyH);
    cleanup = () => document.removeEventListener('keydown', keyH);
    const chat = $('#tk-chat');
    const bubble = (who, l, cls) => `<div class="tp-b ${cls}"><div class="tp-who">${esc(who)}</div>
      <div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(l[0])}</div><div class="py-line">${esc(l[1])}</div>
      <details class="tp-vi"><summary class="note">Nghĩa</summary><div class="note">${esc(l[2])}</div></details></div>${spk(l[0]) ? sayBtn(spk(l[0])) : ''}</div></div>`;
    const spk = (z) => z.replace(/（[^）]*）/g, '').trim();   // （…）= lời dẫn cảnh, không đọc
    // v5.16.0 (người dùng: "chat tự nhiên, tự cuộn câu trả lời lên"): khung chat cuộn riêng như app nhắn tin, tin mới trượt lên đáy
    const down = () => requestAnimationFrame(() => chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' }));
    const say = (html) => { chat.insertAdjacentHTML('beforeend', html); const el = chat.lastElementChild; if (el) el.classList.add('tk-new'); down(); };
    function scene() {
      const sc = order[si], t = TH[sc.th];
      chat.innerHTML = '';
      $('#tk-head').innerHTML = `<div class="tk-sc"><span class="gm-em c${si % 4}">${esc(sc.pl)}</span><span class="tk-t"><b><span class="zh no-tone">${esc(sc.zh)}</span> · ${esc(sc.vi)}</b>
        <span class="note">${lvTag(sc.lv)}${esc(t[1] + ' ' + t[2])} · cảnh ${si + 1}</span></span></div>`;
      say(`<p class="note tk-ctx">${esc(sc.ctx)} Bạn nói chuyện với <span class="zh no-tone">${esc(sc.who)}</span>.</p>`);
      ti = 0; turn();
    }
    function turn() {
      const sc = order[si], tu = sc.turns[ti], key = sc.id + ':' + ti;
      const npc = pick1(tu.n), good = pick1(tu.o), bad = shuffle(tu.x).slice(0, 2);
      const opts = shuffle([good].concat(bad));
      $('#tk-acts').innerHTML = ''; $('#tk-ask').innerHTML = '';
      // người kia "đang gõ…" một chút rồi tin nhắn mới hiện ra
      say(`<div class="tp-b npc tk-typing" aria-label="${esc(sc.who)} đang trả lời"><i></i><i></i><i></i></div>`);
      setTimeout(() => {
        if (!chat.isConnected) return;
        const ty = chat.querySelector('.tk-typing'); if (ty) ty.remove();
        say(bubble(sc.who, npc, 'npc'));
        if (spk(npc[0])) speak(spk(npc[0]));
        ask();
      }, ti || chat.children.length > 2 ? 750 : 450);
      function ask() {
        $('#tk-ask').innerHTML = `${timeBar('tk-clock')}<p class="note tk-q">Bạn trả lời (${ti + 1}/${sc.turns.length}):</p>
          <div class="ls-opts tk-opts" id="tk-opts">${opts.map((o, k) => `<button class="ls-opt tk-o" data-k="${k}"><span class="zh no-tone">${esc(o[0])}</span><span class="ls-py py-line">${esc(o[1])}</span></button>`).join('')}</div>
          `;
        let lock = false;
        const t0 = gnow(), T = TIME.taipei(sc.lv);
        const ck = clock('tk-clock', T, () => pick(-1));
        $('#tk-opts').addEventListener('click', (e) => { const b = e.target.closest('.tk-o'); if (b) pick(+b.dataset.k); });
        keyT = (e) => { const k = optIdx(e, 3); if (k >= 0) pick(k); };
        function pick(k) {
          if (lock) return; lock = true; ck.stop(); keyT = null;
          const o = k >= 0 ? opts[k] : null, ok = o === good, left = Math.max(0, 1 - (gnow() - t0) / (T * 1000));
          $$('#tk-opts .tk-o').forEach((x) => x.classList.add(opts[+x.dataset.k] === good ? 'hit' : 'off'));
          if (o && !ok) $(`#tk-opts .tk-o[data-k="${k}"]`).classList.add('wrong');
          mark('talk', key, ok);
          deskPush(good[0], good[2], ok);
          if (ok) { const g = 10 + Math.round(left * 10); score += g; right++; streak++; sfx('ok'); }
          else { streak = 0; lives--; lifeUI(lives, L0); sfx('bad'); wrong.push([sc, npc, good, o]); }
          $('#tk-s').textContent = score; $('#tk-c').textContent = streak;
          const sk = $('#tk-ck'); if (sk) sk.classList.toggle('hot', streak >= 3);
          say(o ? bubble('Bạn', o, 'me ' + (ok ? 'ok' : 'bad')) : `<p class="note tk-ctx">Hết giờ, bạn chưa trả lời.</p>`);
          const more = ti + 1 < sc.turns.length || si + 1 < order.length, go = lives > 0 && more;
          const next = () => {
            $('#tk-acts').innerHTML = endBtn('tk-next', go, true, ti + 1 < sc.turns.length ? 'Câu tiếp' : 'Cảnh tiếp');
            $('#tk-next').addEventListener('click', () => {
              if (!go) { finish(); return; }
              ti++;
              if (ti < sc.turns.length) turn();
              else { done++; si++; sfx('win'); scene(); }
            });
            autoNext('#tk-next', go, ok);
          };
          const fb = `<div class="card or-out tk-fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Hay lắm!' : o ? 'Chưa hợp.' : 'Hết giờ.'}</b>${o && !ok ? ' ' + esc(o[3]) : ''}
            <p class="note">${esc(tu.tip)}</p>${ok ? `<p class="note">${esc(good[2])}</p>` : ''}</div>`;
          if (ok || !go) {   // đúng, hoặc hết mạng: như cũ
            $('#tk-ask').innerHTML = fb + (ok ? '' : `<p class="note">Nên nói: <span class="zh no-tone">${esc(good[0])}</span> · ${esc(good[2])}</p>`);
            sayAns(good[0]); next(); return;
          }
          /* v5.16.0 (người dùng 2026-12-21): sai thì phải tự bấm "nói lại" câu đúng, cuộc trò chuyện mới đi tiếp (không tự sang câu). */
          $('#tk-ask').innerHTML = `${fb}<p class="note tk-q">Bấm để nói lại cho đúng:</p>
            <div class="ls-opts tk-opts"><button class="ls-opt tk-o tk-redo" id="tk-redo"><span class="zh no-tone">${esc(good[0])}</span><span class="ls-py py-line">${esc(good[1])}</span><span class="note">${esc(good[2])}</span></button></div>`;
          $('#tk-acts').innerHTML = '';
          const redo = () => {
            keyT = null;
            say(bubble('Bạn · nói lại', good, 'me ok'));
            speak(good[0]); sfx('tap');
            $('#tk-ask').innerHTML = fb;
            next();
          };
          $('#tk-redo').addEventListener('click', redo, { once: true });
          keyT = (e) => { if (optIdx(e, 1) === 0 || e.key === 'Enter') { e.preventDefault(); redo(); } };
        }
      }
    }
    function finish() {
      if (!cleanup) return;
      cleanup(); cleanup = null; keyT = null; lastSong = null; Music.stop();
      const prev = G.talk.best[lv] || 0, rec = score > prev;
      if (rec) G.talk.best[lv] = score;
      scoreRun('talk', lv, score); saveG();
      resultScreen({
        zh: '話', c: 3, big: String(score), win: rec, stars: starsN(right),
        sub: `Đúng ${right} lượt · xong ${done} cảnh · ${rec ? (prev ? 'Kỷ lục mới!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + prev}`,
        again: () => playTalk(th, lv), home: SITE.talk2 ? '#/taipei/luyen' : '#/taipei', homeLabel: 'Đổi chủ đề',
        listTitle: 'Câu cần ôn', listNote: wrong.length ? 'Ván sau sẽ gặp lại các lượt này trước.' : 'Không sai lượt nào.',
        list: wrong.map(([sc, npc, good, o]) => `<div class="exr"><div class="exr-t"><div class="note">${esc(sc.zh)} · <span class="zh no-tone">${esc(npc[0])}</span></div>
          <div class="zh exr-zh">${esc(good[0])}</div><div class="py-line">${esc(good[1])}</div><div class="note">${esc(good[2])}</div></div>${sayBtn(good[0])}</div>`).join('')
      });
    }
    if (!order.length) { finish(); return; }
    scene();
  }

  /* =====================================================================
     2 · 對對 Lật cặp (2.39.0: trò nghe; ForesterX 2026-12-24 chọn "Lật cặp thành trò nghe", trước đó là lật 16 thẻ úp nhớ vị trí)
     8 thẻ loa + 8 thẻ chữ Hán (hoặc nghĩa) mở sẵn. Chạm loa để nghe, chạm thẻ khớp. Từ trong ván đi từng đôi đọc gần giống nhau,
     không có hai từ đồng âm hay trùng nghĩa. Chọn nhầm: thẻ đó hiện pinyin, loa đọc lại, chờ hơn một giây mới chọn tiếp nên đoán mò không lợi.
     Điểm là thời gian ghép đủ 8 cặp. Từ chọn nhầm sẽ gặp lại ở ván sau.
     ===================================================================== */
  const PR_N = 8;
  function viewPairs() {
    const key = () => G.pairs.mode + (G.pairs.lv || 2);
    startScreen({
      zh: '對', c: 2, title: 'Lật cặp', desc: 'Chạm thẻ loa để nghe một từ, rồi tìm thẻ khớp với từ đó. Ghép đủ 8 cặp càng nhanh càng tốt.',
      opts: [
        { id: 'mode', label: 'Nghe rồi tìm', items: [['hz', 'Chữ Hán'], ['nv', 'Nghĩa']], cur: G.pairs.mode, set: (v) => { G.pairs.mode = v === 'nv' ? 'nv' : 'hz'; } },
        { id: 'lv', label: 'Cấp TOCFL', items: LV7, cur: G.pairs.lv || 2, set: (v) => { G.pairs.lv = +v; } }
      ],
      best: G.pairs.best[key()] ? `Tốt nhất <b>${fmtT(G.pairs.best[key()])}</b>` : '',
      time: () => `Cả ván <b>${secTxt(TIME.pairs(G.pairs.lv || 2, G.pairs.mode))}</b> · mỗi cặp đúng thêm ${TIME.bonus.pairs} giây`,
      note: window.speechSynthesis ? 'Cần bật âm lượng. Nhiều từ trong ván đọc gần giống nhau, nên nghe kỹ thanh điệu. Chạm lại thẻ loa để nghe thêm lần nữa. Từ chọn nhầm sẽ gặp lại ở ván sau. Kỷ lục tính riêng cho từng kiểu và từng cấp.' : 'Máy này chưa có giọng đọc tiếng Trung nên trò này chưa chơi được.',
      duel: 'pairs',
      go: () => loadThen(needLv(G.pairs.lv || 2), () => playPairs(G.pairs.mode, G.pairs.lv || 2), 'Chưa Tải Được Từ Cấp C.')
    });
  }

  // hai từ không được nằm chung một ván: cùng chữ, đồng âm hoàn toàn, hoặc có chung một nghĩa
  const pyKey = (x) => x.normalize('NFC').toLowerCase().replace(/[^a-zà-ǜ]/g, ''), glosses = (w) => w.vi.toLowerCase().split(/[,;/()]/).map((t) => t.trim()).filter(Boolean);
  const prSame = (a, b) => a.hz === b.hz || pyKey(a.py) === pyKey(b.py) || glosses(a).some((g) => glosses(b).includes(g));
  // độ giống khi nghe: 3 chỉ khác thanh, 2 cùng vần, 1 chung chữ đầu hoặc chữ cuối
  function prNear(a, b) {
    const x = bare(a.py), y = bare(b.py), cut = (t) => t.replace(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/, '');
    if (x === y) return 3;
    if (a.hz.length !== b.hz.length) return 0;
    return cut(x) === cut(y) ? 2 : a.hz[0] === b.hz[0] || a.hz.slice(-1) === b.hz.slice(-1) ? 1 : 0;
  }
  // bốn từ theo lượt gặp lại, mỗi từ kéo theo một từ đọc gần giống nó nhất
  function prWords(lv, mode) {
    const list = fresh('pairs', DATA.tones.filter((w) => w.lv === lv && w.vi && w.vi.length <= 22), (w) => w.hz), out = [];
    // tìm nghĩa thì hai từ không chung chữ nào: 正途, 正道 nghĩa quá gần nhau, chọn cái nào cũng thấy đúng
    const free = (w) => !out.some((o) => prSame(o, w) || (mode === 'nv' && [...o.hz].some((c) => w.hz.includes(c))));
    for (const w of list) {
      if (out.length >= PR_N) break;
      if (!free(w)) continue;
      out.push(w);
      let top = 0, mate = null;
      for (const x of list) { if (top === 3) break; const n = prNear(w, x); if (n > top && free(x)) { top = n; mate = x; } }
      if (mate && out.length < PR_N) out.push(mate);
    }
    return out;
  }

  function playPairs(mode, lv) {
    const words = prWords(lv, mode), loa = shuffle(words.map((w, i) => i)), face = shuffle(words.map((w, i) => i)), LIM = TIME.pairs(lv, mode) * 1000;
    let cur = null, found = 0, wrong = 0, lock = true, t0 = 0, tick = 0, ck = null, over = '', ended = false;
    const bad = {}, got = {};
    music('pairs');
    const card = (side, i, k, front) => `<button class="pr-card ${side}" data-s="${side}" data-p="${i}" aria-label="${side === 'loa' ? 'Thẻ loa' : 'Thẻ'} ${k + 1}"><span class="pr-in">
        <span class="pr-face pr-back">${side === 'loa' ? ic('vol') : '<span>對</span>'}</span><span class="pr-face pr-front ${side}">${front}</span></span></button>`;
    const zh = (w) => `<span class="zh no-tone${w.hz.length > 2 ? ' long' : ''}${w.hz.length > 3 ? ' two' : ''}">${esc(w.hz)}</span>`, py = (w) => `<span class="pr-py py">${esc(w.py)}</span>`, vi = (w) => `<span class="pr-vi">${esc(w.vi)}</span>`;
    app.innerHTML = `<div class="gm-full pr-full v2">
      ${hudBar('pr-stop', [['Cặp', `<b id="pr-f">0</b>/${words.length}`], ['Nhầm', '<b id="pr-m">0</b>'], ['Còn', `<b id="pr-t">${fmtT(LIM)}</b>`]])}
      ${arena('pairs', `${Scene.html('pairs')}${timeBar('pr-clock')}<div class="pr-grid" id="pr-grid">${loa.map((i, k) => card('loa', i, k, `<span class="pr-on">${ic('vol')}</span><span class="pr-x">${mode === 'hz' ? vi(words[i]) : zh(words[i])}</span>`)).join('')}${
        face.map((i, k) => card(mode, i, k, mode === 'hz' ? `${zh(words[i])}<span class="pr-x">${py(words[i])}</span>` : `${vi(words[i])}<span class="pr-x">${zh(words[i])}${py(words[i])}</span>`)).join('')}</div>`)}
      <div class="or-acts"><button class="btn" id="pr-slow">Nghe chậm</button></div>
    </div>`;
    fitFull(); const grid = $('#pr-grid'); Scene.at(grid, .5);
    $('#pr-stop').addEventListener('click', () => { if (ended) return; over = 'stop'; stopRun(found || wrong, finish, viewPairs); });
    cleanup = () => clearInterval(tick);
    // thẻ chữ lật ra cùng lúc đồng hồ chạy, để không ai đọc trước được
    setTimeout(() => {
      if (!grid.isConnected || ended) return;
      $$('.pr-card:not(.loa)', grid).forEach((el) => { el.classList.add('up'); const w = words[+el.dataset.p]; el.setAttribute('aria-label', mode === 'hz' ? w.hz : w.vi); });
      sfx('go'); lock = false; t0 = gnow();
      ck = clock('pr-clock', LIM / 1000, () => { if (found < words.length) { over = 'time'; finish(); } });
      tick = setInterval(() => { const el = $('#pr-t'); if (el) el.textContent = fmtT(ck.left() * LIM); }, 250);
    }, 700);
    const play = (rate) => { const el = cur; el.classList.add('hear'); speak(words[+el.dataset.p].hz, rate, () => { if (cur !== el || !window.speechSynthesis || !speechSynthesis.speaking) el.classList.remove('hear'); }); };
    const nudge = () => { grid.classList.remove('ask'); void grid.offsetWidth; grid.classList.add('ask'); };
    $('#pr-slow').addEventListener('click', () => { if (lock || ended) return; if (cur) play(0.55); else nudge(); });
    grid.addEventListener('click', (e) => {
      const b = e.target.closest('.pr-card'); if (!b || lock || ended || b.classList.contains('got')) return;
      if (b.dataset.s === 'loa') {
        if (cur && cur !== b) cur.classList.remove('up', 'hear');
        cur = b; b.classList.add('up'); grid.classList.remove('ask'); play(); return;
      }
      if (!cur) { nudge(); return; }   // chưa nghe gì: nhắc chạm thẻ loa
      const p = +cur.dataset.p;
      if (+b.dataset.p === p) {
        const pair = [cur, b]; cur.classList.remove('hear'); cur = null;
        found++; got[p] = 1; $('#pr-f').textContent = found; sfx('ok'); Scene.light(found);
        pair.forEach((el) => el.classList.add('got'));
        mark('pairs', words[p].hz, !bad[p]);
        if (found === words.length) { ck.stop(); clearInterval(tick); lock = true; over = ''; const ms = Math.round(gnow() - t0); finishIn(1500, () => finish(ms)); }
        else ck.add(TIME.bonus.pairs);
        return;
      }
      lock = true; bad[p] = 1; wrong++; $('#pr-m').textContent = wrong;
      sfx('bad'); b.classList.add('no');
      setTimeout(() => { if (cur && !ended && grid.isConnected) play(); }, 500);
      setTimeout(() => { b.classList.remove('no'); lock = false; }, 1300);
    });
    function finish(ms) {
      if (ended) return; ended = true;
      if (ck) ck.stop(); clearInterval(tick); cleanup = null; lastSong = null; Music.stop();
      words.forEach((w, i) => { if (bad[i] && !got[i]) mark('pairs', w.hz, false); });   // nhầm mà chưa kịp ghép; từ chưa nghe tới thì không ghi
      const key = mode + lv, prev = G.pairs.best[key] || 0, rec = !over && (!prev || ms < prev), N = words.length;
      if (rec) G.pairs.best[key] = ms; scoreRun('pairs', key, over ? 0 : ms); saveG();
      const miss = Object.keys(bad).length, nm = wrong ? `nhầm ${wrong} lần` : 'không nhầm lần nào';
      resultScreen({
        zh: '對', c: 2, big: over ? `${found}/${N}` : fmtT(ms), stars: over ? 0 : wrong <= 1 ? 3 : wrong <= 4 ? 2 : 1, win: rec,
        sub: over ? `${over === 'time' ? 'Hết giờ' : 'Đã dừng'} · ghép được ${found}/${N} cặp, ${nm}` : `${nm[0].toUpperCase() + nm.slice(1)} · ${rec ? (prev ? (fmtT(prev) === fmtT(ms) ? 'Kỷ lục mới, nhanh hơn chưa tới một giây!' : 'Nhanh hơn kỷ lục cũ ' + fmtT(prev) + '!') : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + fmtT(prev)}`,
        again: () => playPairs(mode, lv),
        listTitle: 'Từ trong ván', listNote: miss ? 'Ván sau sẽ gặp lại các từ bạn chọn nhầm.' : 'Không có từ nào bị nhầm.',
        list: words.map((w, i) => [w, i]).sort((a, b) => (bad[b[1]] || 0) - (bad[a[1]] || 0)).map(([w, i]) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${w.hz.split('').map((ch, k) => `<span class="t${w.tn[k]}">${esc(ch)}</span>`).join('')}${bad[i] ? ' <span class="note">&nbsp;nghe nhầm</span>' : ''}</div><div class="py-line">${esc(w.py)}</div><div class="note">${lvTag(w.lv)}${esc(w.vi)}</div></div>${sayBtn(w.hz)}</div>`).join('')
      });
    }
  }

  /* =====================================================================
     5 · 部件 Ghép bộ thủ (v4.3.0: theo chữ hiện đại, có mức độ; v4.4.0: Học 214 bộ thủ, Chữ của tôi)
     Tách chữ theo hình chữ phồn thể đang viết hôm nay; bộ thủ tra từ điển theo Unihan (Khang Hy).
     Một bộ phận chỉ được gọi là "gợi âm" khi âm đọc hôm nay còn giống/gần (sm 2/1).
     Chọn mức: Cấp 1–4 (cấp TBCL thấp nhất của từ có chữ đó) và Cấu tạo (cx: 1 = 2 bộ phận, 2 = 3 bộ phận, 3 = nhiều tầng).
     Ba chế độ:
       拼 Ghép chữ  — ghép 2 bộ phận; chữ nhiều tầng thì ghép từng tầng từ trong ra (身 + 寸 → 射, 言 + 射 → 謝).
                      Dễ 6 viên; Khó 9 viên với bộ phận dễ nhầm (氵/冫, 木/禾…).
       族 Họ chữ    — cho một bộ thủ tra từ điển, chạm mọi chữ thuộc bộ đó. Mức Khó cài chữ có chứa hình bộ đó nhưng tra bộ khác (問 có 口 nhưng thuộc bộ 門).
       聲 Tìm bộ gợi âm — chạm bộ phận gợi âm đọc (chỉ hỏi chữ có âm còn giống/gần).
     Sổ chữ: G.parts.k {hz: [đúng, sai, lần gần nhất đúng]}; câu hỏi ưu tiên chữ hay sai và chữ chưa gặp. "Đã thuộc" = đúng ≥2 lần và lần gần nhất đúng.
     ===================================================================== */
  const LAY = { lr: 'Trái · phải', tb: 'Trên · dưới', out: 'Bao ngoài', mix: 'Lồng vào nhau' };
  const PMODE = { build: 'Ghép chữ', fam: 'Họ chữ', sound: 'Tìm bộ gợi âm' };
  const PCX = { 1: '2 bộ phận', 2: '3 bộ phận', 3: 'Nhiều tầng' };
  const pk = () => (G.parts.k = G.parts.k || {});
  const known = (hz) => { const r = pk()[hz]; return !!r && r[0] >= 2 && r[2] === 1; };
  const markK = (hz, ok) => { const r = pk()[hz] || [0, 0, 0]; r[ok ? 0 : 1]++; r[2] = ok ? 1 : 0; pk()[hz] = r; };
  // Chọn n chữ: chữ sai gần nhất trước, rồi chữ chưa gặp, rồi chữ gặp ít; mỗi nhóm trộn ngẫu nhiên.
  function pickChars(pool, n) {
    const k = pk(), w = (c) => { const r = k[c.hz]; return (!r ? 1 : r[2] === 0 ? 0 : 2 + r[0]) - (isMine(c) ? 0.5 : 0); };
    const S = seenOf('parts'), d = today(), rested = (c) => { const r = S[c.hz]; return r && r[1] && d - r[0] < REST ? 1 : 0; };
    return shuffle(pool).sort((x, y) => rested(x) - rested(y) || w(x) - w(y)).slice(0, n);
  }
  const radOf = (q) => DATA.bjRad[q.r] || { zh: '', hv: '', vi: '' };
  // các hình của một bộ thủ: chữ gốc + dạng biến thể trong ngoặc, ví dụ "水 (氵)" → 水, 氵
  const radShapes = (r) => [...((DATA.bjRad[r] || {}).zh || '')].filter((ch) => /[\u2e80-\u2fdf\u4e00-\u9fff]/.test(ch));
  // các bước ghép (từ trong ra ngoài) của một chữ
  function steps(q) {
    const out = [];
    // path: vị trí bộ phận trong chữ (khớp khóa "g" của data/strokes), [] = cả chữ
    const walk = (node, parts, lay, d, path) => {
      parts.forEach((x, j) => { const sb = DATA.bjSub[x]; if (sb && d < 4) walk(x, sb.slice(0, 2), sb[2], d + 1, path.concat(j)); });
      out.push({ node, parts, lay, path });
    };
    walk(q.hz, q.parts, q.lay, 0, []);
    return out;
  }
  // nghĩa của một bộ phận: bảng bộ phận, rồi tới bảng 214 bộ thủ theo hình (王 → bộ Ngọc)
  let radByShape = null;
  const partMean = (p) => {
    if (DATA.bjBs[p]) return DATA.bjBs[p];
    if (!radByShape) { radByShape = {}; Object.keys(DATA.bjRad).forEach((n) => radShapes(n).forEach((ch) => { if (!radByShape[ch]) radByShape[ch] = DATA.bjRad[n]; })); }
    return radByShape[p] || null;
  };
  // pinyin + nghĩa của một bộ phận (người dùng 2026-12-20: ghi rõ đủ nghĩa tiếng Việt và pinyin)
  const partPy = (p) => DATA.bjPy[p] || '';
  const partVi = (p) => { const b = partMean(p); return b ? b.vi : DATA.bjPv[p] || ''; };
  const plus = (q) => q.parts.map(esc).join(' + ');
  // viên ở Tìm bộ gợi âm: pinyin trên, chữ giữa, nghĩa dưới; noPy = ẩn pinyin tới khi trả lời. Ghép chữ chỉ hiện chữ Hán trên viên (ForesterX 2026-12-30)
  const pieceIn = (x, noPy) => `<span class="pt-ppy${noPy ? ' hide' : ''}">${esc(partPy(x))}</span><span class="zh no-tone">${esc(x)}</span><span class="pt-pvi">${esc(partVi(x))}</span>`;
  function explain(q) {
    const hasS = q.s != null;
    const sp = hasS ? (q.spy || DATA.bjPy[q.parts[q.s]] || '') : '';
    const same = (p) => q.parts.filter((x) => x === p).length, uniq = new Set(q.parts).size;
    // mỗi bộ phận: chỉ nghĩa → Hán Việt · nghĩa; gợi âm → âm đọc · "chỉ gợi âm"
    const row = (p, i) => {
      const b = partMean(p), snd = hasS && q.s === i;
      const py = snd ? sp || partPy(p) : partPy(p);
      return `<div class="pt-exp-r${snd ? ' snd' : ''}"><span class="pt-exp-p zh no-tone">${esc(p)}</span><span>${same(p) > 1 ? `<b>${same(p)} ×</b> ` : ''}<b class="pt-exp-py">${esc(py)}</b>${b && b.hv ? ` · <b>${esc(b.hv)}</b>` : ''}${partVi(p) ? ` · ${esc(uniq > 3 ? partVi(p).replace(/ \(.*|[;,].*/, '') : partVi(p))}` : ''}${snd || !q.x || q.sem === i ? `<span class="note"> → ${snd ? 'chỉ gợi âm' : 'chỉ nghĩa'}</span>` : ''}</span></div>`;
    };
    const st = q.f ? [] : steps(q).filter((x) => x.path.length <= 1); // như cách chơi: không xé nhỏ hơn một lần
    const layers = st.length > 1 ? `<p class="note"><b>Các tầng:</b> ${st.map((x) => `${esc(x.node)} = ${plus(x)}`).join(' · ')}</p>` : '';
    return `<div class="pt-exp${uniq > 3 ? ' many' : ''}">${q.parts.map((p, i) => (q.parts.indexOf(p) === i || (hasS && q.s === i) ? row(p, i) : '')).join('')}${layers}${q.n ? `<p class="note">${esc(q.n)}</p>` : ''}</div>`;
  }
  const charRow = (q) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(q.hz)} <span class="note">&nbsp;= ${plus(q)}</span></div><div class="py-line">${esc(q.py)}</div><div class="note">${esc(q.vi)}</div></div>${sayBtn(q.hz)}</div>`;
  /* Chữ của tôi: chữ trong từ bạn hay sai ở web học (Ôn tập, chữ phải chạm xem pinyin), chữ chơi sai gần đây ở trang trò chơi
     và chữ trong bài giáo trình bạn mở gần nhất. Chỉ đọc dữ liệu của web học, không ghi. */
  let MINE = null;
  const hzOf = (t) => (String(t || '').match(/[\u4e00-\u9fff]/g) || []);
  async function loadMine() {
    if (MINE) return MINE;
    const weak = new Set(), book = new Set();
    Object.values(MAIN.items || {}).forEach((it) => {
      if (it && it.kind === 'vocab' && (it.status === 'chua_vung' || it.wrong_count > 0)) hzOf(it.label).forEach((c) => weak.add(c));
    });
    // chữ chơi sai gần đây ở các trò về từ / chữ (G.seen: [ngày, 0 = sai])
    ['tones', 'listen', 'chain', 'opp', 'measure', 'pairs', 'parts'].forEach((gm) => Object.entries((G.seen || {})[gm] || {}).forEach(([k, r]) => { if (r && !r[1]) hzOf(k).forEach((c) => weak.add(c)); }));
    Object.keys(MAIN.peeks || {}).forEach((k) => { if (k.length <= 4) hzOf(k).forEach((c) => weak.add(c)); });
    // bài giáo trình mở gần nhất (web học nhớ các trang đã mở theo thứ tự trong 'tocfl.nav')
    let les = null;
    const nav = SITE.solo ? {} : readJSON('tocfl.nav', {});
    const routes = Object.keys(nav.y || {}).concat(Object.values(nav.tabs || {}));
    routes.forEach((r) => { const m = /^#\/book\/(\d+)\/(\d+)/.exec(r); if (m) les = [+m[1], +m[2]]; });
    if (les) {
      try {
        const tb = await fetch('../data/textbook.json', { cache: 'no-cache' }).then((r) => r.json());
        const bk = tb.books.find((b) => b.book === les[0]);
        const ls = bk && bk.lessons.find((l) => l.n === les[1]);
        if (ls) ls.words.forEach((w) => hzOf(w.hz).forEach((c) => book.add(c)));
        else les = null;
      } catch (e) { les = null; }
    }
    const has = new Set(DATA.bj.map((c) => c.hz));
    const w = [...weak].filter((c) => has.has(c)), b = [...book].filter((c) => has.has(c));
    MINE = { set: new Set(w.concat(b)), weak: w.length, book: b.length, les };
    return MINE;
  }
  const isMine = (c) => !!MINE && MINE.set.has(c.hz);
  const inLv = (c, lv) => lv === 'all' || Math.min(c.lv, 7) === +lv;   // cấp chữ 1–7 (C1–C2+ từ v5.16.0)
  const inCx = (c, cx) => cx === 'all' || c.cx === +cx;

  // nhãn mức Khó theo từng chế độ, nói rõ khó ở chỗ nào
  const HARD = { build: 'Khó: mảnh nhiễu giống', fam: 'Khó: có chữ bẫy', sound: 'Khó: ẩn pinyin' };
  async function viewParts() {
    if (!PMODE[G.parts.mode]) G.parts.mode = 'build'; // bản cũ có chế độ 'rad', nay là trò 首 riêng
    const m = G.parts.mode;
    const mine = await loadMine();
    const nk = DATA.bj.filter((c) => known(c.hz)).length;
    const src = mine.set.size ? (G.parts.src || 'all') : 'all';
    const mineLine = mine.set.size
      ? `Chữ của tôi: <b>${mine.set.size}</b> chữ (${[mine.weak ? mine.weak + ' chữ trong từ hay sai' : '', mine.les ? mine.book + ' chữ ở Quyển ' + mine.les[0] + ' Bài ' + mine.les[1] : ''].filter(Boolean).join(', ')})`
      : SITE.solo ? 'Chữ của tôi: chưa có (cần chữ chơi sai ở các trò về từ, chữ)' : 'Chữ của tôi: chưa có (cần từ sai trong Ôn tập, chữ chơi sai ở trò chơi hoặc mở một bài Giáo trình ở web học)';
    startScreen({
      life: 'parts', back: '#/', zh: '部', c: 0, title: 'Ghép bộ thủ', desc: 'Hiểu chữ Hán từ bên trong: bộ nào chỉ nghĩa, bộ nào gợi âm, tra từ điển bộ gì. Đúng và kịp giờ thì chơi tiếp không giới hạn; sai hoặc hết giờ mất một mạng, hết mạng là hết ván.',
      opts: [
        { id: 'mode', label: 'Chế độ', items: Object.entries(PMODE), cur: m, set: (v) => { G.parts.mode = v; saveG(); viewParts(); } },
        { id: 'src', label: 'Nguồn chữ', items: [['all', 'Tất cả'], ['mine', 'Chữ của tôi']], cur: src, set: (v) => { G.parts.src = v; } },
        { id: 'lv', label: m === 'build' ? 'Cấp từ vựng' : 'Cấp chữ', items: [['all', 'Tất cả']].concat(LV7), cur: G.parts.lv || 'all', set: (v) => { G.parts.lv = v; } },
        // chỉ hiện tùy chọn có tác dụng với chế độ đang chọn: Cấu tạo chỉ dùng cho Ghép chữ
        m === 'build' ? { id: 'cx', label: 'Cấu tạo', items: [['all', 'Tất cả']].concat(Object.entries(PCX)), cur: G.parts.cx || 'all', set: (v) => { G.parts.cx = v; } } : null,
        { id: 'hard', label: 'Độ khó', items: [[0, 'Dễ'], [1, HARD[m]]], cur: G.parts.hard ? 1 : 0, set: (v) => { G.parts.hard = +v; } }
      ].filter(Boolean),
      best: `<span class="pt-book"><span class="pt-bar"><i data-p="${Math.round(nk * 100 / DATA.bj.length)}"></i></span><span>Sổ chữ: đã thuộc <b>${nk}</b>/${DATA.bj.length}</span></span>`
        + (G.parts.bm && G.parts.bm[m] ? ` · Tốt nhất ${esc(PMODE[m])} <b>${G.parts.bm[m]}</b>/10` : '')
        + `<br><span class="pt-mine">${mineLine}</span>`,
      time: () => (m === 'build' ? `Mỗi chữ <b>${TIME.parts('build', G.parts.hard, 2)}–${TIME.parts('build', G.parts.hard, 3)} giây</b> (thêm 5 giây cho mỗi bộ phận)` : `Mỗi câu <b>${TIME.parts(m, G.parts.hard)} giây</b>`) + (G.parts.hard ? ' · mức Khó thêm giờ vì nhiều mảnh hơn' : ''),
      note: (SITE.solo ? 'Chữ của tôi: chữ bạn chơi sai gần đây ở các trò về từ, chữ' : 'Chữ của tôi: chữ trong từ bạn hay sai ở web học và trong bài Giáo trình mở gần nhất') + '; ít chữ quá thì thêm chữ khác cho đủ. Từ vựng lấy từ toàn bộ danh sách từ TOCFL A1–C2+ của web; chữ tượng hình không tách được (人, 水, 年…) thì không hỏi. Ghép chữ: đề là một từ vựng, chữ cần ghép hiện bằng pinyin, chữ còn lại hiện chữ Hán (péng 友 là 朋友); chạm các bộ phận có trong chữ, theo thứ tự nào cũng được; nét của bộ đó viết dần trên ô ly, đủ bộ thì cả chữ viết lại đúng thứ tự nét (thứ tự nét theo dữ liệu Make Me a Hanzi, chuẩn đại lục, vài chữ khác chuẩn Đài Loan). Chạm sai 2 lần thì xem đáp án. Cấu tạo: chữ nhiều tầng thì tách thêm một lần rồi chọn một lượt (嘴 = 口 + 此 + 角), không xé nhỏ hơn. Họ chữ: chạm mọi chữ tra từ điển thuộc bộ đã cho. Tìm bộ gợi âm: chạm bộ phận gợi âm đọc. Chữ sai được hỏi lại sớm hơn.',
      duel: 'parts',
      go: () => playParts(m, String(G.parts.lv || 'all'), m === 'build' ? String(G.parts.cx || 'all') : 'all', !!G.parts.hard, mine.set.size ? (G.parts.src || 'all') : 'all')
    });
    const bar = $('.pt-bar i'); if (bar) bar.style.width = bar.dataset.p + '%';
  }

  function playParts(mode, lv, cx, hard, src) {
    src = src || 'all';
    // Ghép chữ: cấp là cấp của TỪ (chọn B1 thì đề là từ B1); hai chế độ kia: cấp thấp nhất của từ có chữ đó
    if (mode === 'build' && !BW) { loadThen(loadBW(), () => { if (DUEL.on) seedRand(DUEL.seed); playParts(mode, lv, cx, hard, src); }, 'Chưa Tải Được Từ Vựng.'); return; }
    const wordsOf = (c) => ((mode === 'build' && BW.of[c.hz]) || []).filter((w) => lv === 'all' || w.lv === +lv);
    const base = DATA.bj.filter((c) => (mode === 'build' ? wordsOf(c).length : inLv(c, lv)) && inCx(c, cx));
    let pool = mode === 'sound' ? base.filter((c) => c.s != null && c.parts.length === 2) : base;
    // Chữ của tôi: chỉ lấy chữ của tôi; dưới 10 chữ thì thêm chữ khác (pickChars vẫn đưa chữ của tôi lên trước)
    if (src === 'mine') { const mp = pool.filter(isMine); if (mp.length >= 10) pool = mp; }
    const allParts = [...new Set(DATA.bj.flatMap((c) => c.parts).concat(Object.values(DATA.bjSub).flatMap((v) => v.slice(0, 2))))];
    const N = 10;
    let n = 0, right = 0, streak = 0, bestStreak = 0;
    const wrong = [];
    let qs;
    if (mode === 'fam') {
      const cnt = {};
      base.forEach((c) => { (cnt[c.r] = cnt[c.r] || []).push(c); });
      const rs = Object.keys(cnt).filter((r) => cnt[r].length >= 3);
      const mineR = src === 'mine' ? rs.filter((r) => cnt[r].some(isMine)) : [];
      qs = shuffle(mineR).concat(shuffle(rs.filter((r) => !mineR.includes(r)))).map((r) => ({ r: +r, has: cnt[r] }));
    } else qs = pickChars(pool, pool.length);
    // Tất cả cấp: đi vòng A1 → C2+, mỗi cấp một chữ, để từ khó (rất nhiều) không lấn hết từ dễ
    if (mode === 'build' && lv === 'all') {
      const by = {}; qs.forEach((c) => (by[Math.min(c.lv, 7)] = by[Math.min(c.lv, 7)] || []).push(c));
      const ks = Object.keys(by).sort(); qs = [];
      for (let i = 0; ks.some((k) => by[k][i]); i++) ks.forEach((k) => { if (by[k][i]) qs.push(by[k][i]); });
    }
    if (!qs.length) {
      // lọc quá hẹp (ví dụ Nhiều tầng + Cấp 1): nới Cấu tạo rồi tới Cấp
      if (cx !== 'all') { playParts(mode, lv, 'all', hard, src); return; }
      if (lv !== 'all') { playParts(mode, 'all', cx, hard, src); return; }
    }
    music('parts');
    let lives = livesOf('parts');
    const L0 = lives;
    const hud = () => hudBar('pt-stop', [['Mạng', hearts(lives, L0)], ['Đúng', `<b id="pt-r">${right}</b>`], ['Chuỗi', `<b>${streak}</b>`, 'pt-sk', 'pt-streak' + (streak >= 3 ? ' hot' : '')]]);
    const after = (ok, qList, wait) => {
      sfx(ok ? 'ok' : 'bad');
      if (ok) { right++; streak++; bestStreak = Math.max(bestStreak, streak); } else { streak = 0; lives--; lifeUI(lives, L0); }
      const r = $('#pt-r'); if (r) r.textContent = right;
      const sk = $('#pt-sk'); if (sk) { sk.querySelector('b').textContent = streak; sk.classList.toggle('hot', streak >= 3); } Scene.light(streak);
      qList.forEach(([q, good]) => { markK(q.hz, good); mark('parts', q.hz, good); if (!good && !wrong.includes(q)) { wrong.push(q); } });
      saveG();
      const go = lives > 0 && n + 1 < qs.length;
      $('#pt-acts').innerHTML = endBtn('pt-next', go, true);
      $('#pt-next').addEventListener('click', () => { if (go) { n++; show(); } else finish(); });
      if (ok || !retap('#pt-next', '#sd-opts .snd')) autoNext('#pt-next', go, ok, wait);   // chỉ Tìm bộ gợi âm có một ô đúng để chạm lại
    };
    const bind = (at, y) => { fitFull(); Scene.at($(at), y); $('#pt-stop').addEventListener('click', () => stopRun(right || lives < L0, finish, viewParts)); };

    function show() { sayNo(n + 1); if (mode === 'build') {
      const here = hold(), slow = setTimeout(() => { if (here()) { app.innerHTML = `<div class="gm-full pt-full v2">${hud()}<div class="boot" role="status"><span>Đang tải nét chữ…</span></div></div>`; bind('.boot'); } }, 250);
      loadStrokes(qs[n].hz).then(() => { clearTimeout(slow); if (here()) showBuild(qs[n]); if (qs[n + 1]) loadStrokes(qs[n + 1].hz); });
    } else ({ fam: showFam, sound: showSound })[mode](qs[n]); }

    /* --- 拼 Ghép chữ: chạm đúng bộ phận → nét của bộ đó viết dần trên ô ly; đủ bộ → cả chữ viết lại đúng thứ tự nét --- */
    function showBuild(q) {
      // chữ nhiều tầng: tách thêm một lần rồi chọn một lượt (鐘 = 金 + 立 + 里, 嘴 = 口 + 此 + 角), không xé nhỏ hơn
      const leavesOf = (c) => {
        const out = [], walkL = (parts, path, d) => parts.forEach((x, j) => { const sb = DATA.bjSub[x]; if (sb && d < 1 && !c.f) walkL(sb.slice(0, 2), path.concat(j), d + 1); else out.push({ x, key: path.concat(j).join('.') }); });
        walkL(c.parts, [], 0);
        return out;
      };
      const leaves = leavesOf(q);
      // đề là một từ vựng: chữ cần ghép hiện pinyin, chữ còn lại hiện chữ Hán (朋友 → péng 友; ForesterX 2026-12-30). Trả lời xong thì hiện đủ chữ
      // gặp lại chữ thì đổi sang từ kế tiếp có chữ đó, nên chơi lâu là qua hết mọi từ
      const ws = wordsOf(q), seen = (pk()[q.hz] || [0, 0]).slice(0, 2).reduce((a, b) => a + b, 0), W = DUEL.on ? pick1(ws) : ws[seen % ws.length];
      const askW = (full) => `<p class="pt-qw">${[...W.hz].map((ch, i) => (ch !== q.hz ? `<span class="zh no-tone">${esc(ch)}</span>` : full ? `<span class="zh no-tone pt-qhz">${esc(ch)}</span>` : `<span class="pt-qpy">${esc(W.sy[i])}</span>`)).join('')}</p>`;
      // các viên không được ghép ra một chữ khác cùng âm (Solo Hỗn hợp tắt nghĩa thì không phân biệt được)
      const homo = DATA.bj.filter((c) => c !== q && c.py === q.py).map((c) => leavesOf(c).map((l) => l.x));
      const st = [{ node: q.hz, parts: leaves.map((l) => l.x), keys: leaves.map((l) => l.key), lay: q.lay, path: [] }];
      let k = 0, hinted = false, tries = 0, done = false, used = new Set(), curBag = [];
      const drawn = new Set();
      const D = STK[q.hz];
      const NS = D ? D.s.length : 0;
      const grp = (path) => (path === '' ? [...Array(NS).keys()] : (D && D.g[path]) || []);
      const keyOf = (S, j) => (S.keys ? S.keys[j] : S.path.concat(j).join('.'));
      function bagFor(need, round = 0) {
        let extra;
        if (hard) {
          const like = new Set();
          need.forEach((p) => DATA.bjLike.forEach((g) => { if (g.includes(p)) g.forEach((x) => { if (!need.includes(x)) like.add(x); }); }));
          DATA.bj.forEach((c) => { if (c !== q && c.parts.some((x) => need.includes(x))) c.parts.forEach((x) => { if (!need.includes(x)) like.add(x); }); });
          extra = shuffle([...like]).slice(0, Math.min(5, 9 - need.length));
          extra = extra.concat(shuffle(allParts.filter((x) => !need.includes(x) && !extra.includes(x))).slice(0, Math.max(0, 9 - need.length - extra.length)));
        } else extra = shuffle(allParts.filter((x) => !need.includes(x))).slice(0, Math.max(2, 6 - need.length));
        const all = need.concat(extra);
        if (round < 20 && homo.some((h) => h.some((x) => !need.includes(x)) && h.every((x) => all.includes(x)))) return bagFor(need, round + 1);
        return shuffle(all).map((x, i) => ({ k: i, x }));
      }
      // ô ly 米字格 + một lớp nét cho mỗi nét chữ (tọa độ 1024, gốc Make Me a Hanzi lật trục y)
      const uid = 'ck' + n;
      const svg = D ? `<svg class="pt-oly-svg" viewBox="0 0 1024 1024" aria-hidden="true">
          <g class="pt-grid"><rect x="16" y="16" width="992" height="992"/><path d="M512 16V1008M16 512H1008M16 16L1008 1008M1008 16L16 1008"/></g>
          <g transform="translate(0 900) scale(1 -1)">${D.s.map((d, i) => `<clipPath id="${uid}-${i}"><path d="${d}"/></clipPath>`).join('')}
          ${D.m.map((m, i) => `<path class="sk" data-i="${i}" clip-path="url(#${uid}-${i})" d="M${m.map((p) => p.join(' ')).join('L')}"/>`).join('')}</g></svg>`
        : `<svg class="pt-oly-svg" viewBox="0 0 1024 1024" aria-hidden="true"><g class="pt-grid"><rect x="16" y="16" width="992" height="992"/><path d="M512 16V1008M16 512H1008M16 16L1008 1008M1008 16L16 1008"/></g></svg>`;
      app.innerHTML = `<div class="gm-full pt-full v2">${hud()}
        ${arena('parts', `${Scene.html('parts', Scene.lit(streak))}${timeBar('pt-clock')}<div class="card or-q" id="pt-ask"></div>
        <div class="pt-stage"><div class="pt-frame pt-oly" id="pt-frame">${svg}<span class="pt-res zh" id="pt-res"></span></div></div>
        <div class="pt-bag" id="pt-bag"></div>`)}
        <div class="or-acts" id="pt-acts"><button class="btn" id="pt-hint">Gợi ý</button><button class="btn" id="pt-skip">Bỏ qua</button></div>
      </div>`;
      bind('#pt-frame', .92);
      const skEl = $$('#pt-frame .sk');
      const len = skEl.map((el, i) => D.m[i].reduce((a, p, j, m) => a + (j ? Math.hypot(p[0] - m[j - 1][0], p[1] - m[j - 1][1]) : 0), 0) + 120);
      skEl.forEach((el, i) => { el.style.strokeDasharray = len[i]; el.style.strokeDashoffset = len[i]; });
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let wq = Promise.resolve();
      // viết lần lượt các nét (đúng thứ tự trong chữ); fast = viết lại cả chữ
      const write = (idxs, fast) => {
        idxs.slice().sort((a, b) => a - b).forEach((i) => {
          if (drawn.has(i) && !fast) return;
          drawn.add(i);
          wq = wq.then(() => {
            const el = skEl[i]; if (!el || !el.isConnected) return;
            el.classList.add('on');
            if (still) { el.style.strokeDashoffset = 0; return; }
            const a = el.animate([{ strokeDashoffset: len[i] }, { strokeDashoffset: 0 }], { duration: (fast ? 140 : 260) + len[i] * (fast ? .28 : .5), easing: 'ease-in-out', fill: 'forwards' });
            return a.finished.then(() => { el.style.strokeDashoffset = 0; }, () => {});
          });
        });
        return wq;
      };
      const rewrite = () => {
        wq = wq.then(() => new Promise((r) => setTimeout(r, 350))).then(() => {
          skEl.forEach((el) => { el.getAnimations().forEach((a) => a.cancel()); el.style.strokeDashoffset = len[+el.dataset.i]; el.classList.remove('on', 'now'); el.classList.add('fin'); });
        });
        return write([...Array(NS).keys()], true);
      };
      function stepView() {
        const S = st[k], last = k === st.length - 1;
        const bag = bagFor(S.parts);
        curBag = bag.map((b) => b.x);
        used = new Set();
        const stepTag = st.length > 1 ? `<span class="pt-step">Tầng ${k + 1}/${st.length}</span>` : '';
        $('#pt-ask').innerHTML = last
          ? `${askW()}<p class="note">${stepTag}${lvTag(W.lv)}<b>${esc(W.vi)}</b> · ${LAY[q.lay]} · chọn ${S.parts.length} bộ phận</p>`
          : `<p class="or-vi">Tìm bộ phận của <span class="zh no-tone pt-node">${esc(S.node)}</span></p><p class="note">${stepTag}${DATA.bjPy[S.node] ? `<span class="pt-py">${esc(DATA.bjPy[S.node])}</span> · ` : ''}${LAY[S.lay]} · rồi tới chữ “${esc(q.vi)}”</p>`;
        const box = $('#pt-bag');
        box.className = 'pt-bag' + (bag.length > 6 ? ' n9' : '');
        box.innerHTML = bag.map((b) => `<button class="pt-piece solo" data-k="${b.k}"><span class="zh no-tone">${esc(b.x)}</span></button>`).join('');
        box.onclick = (e) => {
          const b = e.target.closest('.pt-piece'); if (!b || done || b.classList.contains('used') || b.classList.contains('off')) return;
          const x = bag[+b.dataset.k].x;
          const j = S.parts.findIndex((p, jj) => p === x && !used.has(jj));
          if (j >= 0) {
            sfx('tap'); used.add(j); b.classList.add('used'); b.classList.remove('hint');
            write(grp(keyOf(S, j)));
            if (used.size < S.parts.length) return;
            // đủ bộ phận của tầng: viết nốt nét chưa chia được bộ, rồi qua tầng sau / hoàn thành
            done = true;
            write(grp(S.path.join('.'))).then(() => {
              if (last) finish(true);
              else { sfx('ok'); const f = $('#pt-frame'); if (f) { f.classList.remove('step'); void f.offsetWidth; f.classList.add('step'); } setTimeout(() => { k++; done = false; stepView(); }, 350); }
            });
            return;
          }
          tries++; sfx('bad');
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake', 'off');
          const f = $('#pt-frame'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
          if (tries >= 2) { done = true; setTimeout(() => finish(false), 450); }
        };
        const hb = $('#pt-hint'); hb.disabled = hinted;
      }
      // kết thúc câu: viết nốt mọi nét, rồi viết lại cả chữ từ nét đầu tới nét cuối
      function finish(ok, late) {
        done = true; ck.stop();
        const f = $('#pt-frame'); if (!f) return;   // vừa bấm Dừng
        $$('.pt-piece').forEach((el) => { el.disabled = true; });
        // đọc chữ ngay lúc viết lại cả chữ, viết xong là sang câu, không chờ thêm lần nữa
        let wrote;
        if (D) { write([...Array(NS).keys()]); wrote = rewrite().then(() => { if (f) f.classList.add('merge', ok ? 'ok' : 'bad'); }); }
        else { $('#pt-res').textContent = q.hz; f.classList.add('merge', ok ? 'ok' : 'bad'); wrote = Promise.resolve(); }
        sayAns(W.hz);
        $('#pt-ask').innerHTML = `${askW(true)}<p class="note"><span class="pt-py">${esc(W.py)}</span> · <b>${esc(W.vi)}</b></p>`;
        $('#pt-bag').outerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}"><b>${ok ? (hinted ? 'Đúng (có gợi ý)' : 'Đúng rồi!') : late ? 'Hết giờ. Chữ đúng là:' : 'Chữ đúng là:'}</b>${explain(q)}</div>`;
        showIn($('.ga-in .or-out'));
        after(ok && !hinted, [[q, ok && !hinted]], wrote);
      }
      $('#pt-skip').addEventListener('click', () => { if (!done) finish(false); });
      $('#pt-hint').addEventListener('click', (e) => {
        if (done || hinted) return; hinted = true; e.currentTarget.disabled = true;
        const S = st[k], last = k === st.length - 1;
        const left = S.parts.filter((p, j) => !used.has(j));
        const hp = last && q.s != null && left.includes(q.parts[1 - q.s]) ? q.parts[1 - q.s] : last && left.includes(q.parts[q.sem]) ? q.parts[q.sem] : left[0];
        const el = $$('.pt-piece').find((x) => !x.classList.contains('used') && curBag[+x.dataset.k] === hp); if (el) el.classList.add('hint');
        $('#pt-ask .note').insertAdjacentHTML('beforeend', ` · <span class="pt-hint-t">Có ${esc(hp)} (${esc([partPy(hp), partVi(hp)].filter(Boolean).join(' · '))})</span>`);
      });
      const ck = clock('pt-clock', TIME.parts('build', hard, leaves.length), () => { if (!done) finish(false, true); });
      stepView();
    }

    /* --- 族 Họ chữ: bộ thủ tra từ điển --- */
    function showFam(f) {
      const R = DATA.bjRad[f.r];
      const shapes = radShapes(f.r);
      const k = hard ? 4 : 3;
      const yes = shuffle(f.has).slice(0, Math.min(k, f.has.length));
      const noAll = shuffle(DATA.bj.filter((c) => c.r !== f.r));
      // Khó: cài chữ có chứa hình bộ thủ đó nhưng tra từ điển ở bộ khác
      const trap = hard ? noAll.filter((c) => c.parts.some((x) => shapes.includes(x)) || shapes.some((sh) => c.hz.includes(sh))) : [];
      const no = trap.slice(0, 3).concat(noAll.filter((c) => !trap.includes(c))).slice(0, 9 - yes.length);
      const grid = shuffle(yes.concat(no));
      let done = false;
      app.innerHTML = `<div class="gm-full pt-full v2">${hud()}
        ${arena('parts', `${Scene.html('parts', Scene.lit(streak))}${timeBar('pt-clock')}<div class="fm-head"><span class="fm-rad zh no-tone">${esc(shapes[shapes.length - 1] || R.zh)}</span><div><b>Bộ ${esc(R.zh)} · <span class="pt-py">${esc(R.py || '')}</span> · ${esc(R.hv)}</b><p class="note">${esc(R.vi)} · chạm mọi chữ tra từ điển thuộc bộ này</p></div></div>
        <div class="fm-grid" id="fm-grid">${grid.map((c, i) => `<button class="fm-ch" data-i="${i}"><span class="zh no-tone">${esc(c.hz)}</span><span class="fm-vi"><b>${esc(c.py)}</b><br>${esc(c.vi)}</span></button>`).join('')}</div>`)}
        <div class="or-acts" id="pt-acts"><button class="btn primary" id="fm-ok">Xong</button></div>
      </div>`;
      bind('#fm-grid', 1.05);
      $('#fm-grid').addEventListener('click', (e) => {
        const el = e.target.closest('.fm-ch'); if (!el || done) return;
        sfx('tap'); el.classList.toggle('sel');
      });
      const ck = clock('pt-clock', TIME.parts('fam', hard), () => check(true));
      $('#fm-ok').addEventListener('click', () => check());
      function check(late) {
        if (done) return; done = true; ck.stop();
        const res = [];
        let ok = true;
        const traps = [];
        $$('.fm-ch').forEach((el) => {
          const c = grid[+el.dataset.i], has = c.r === f.r, sel = el.classList.contains('sel');
          el.classList.add('shown', has ? 'hit' : 'no');
          if (has !== sel) { ok = false; el.classList.add('wrong'); }
          if (has) res.push([c, sel]); else if (sel) res.push([c, false]);
          if (!has && trap.includes(c)) traps.push(c);
        });
        $('#fm-grid').insertAdjacentHTML('afterend', `${late ? '<p class="note fm-sum"><b>Hết giờ.</b> Chấm theo các chữ bạn đã chạm.</p>' : ''}<p class="note fm-sum">${yes.map((c) => `${esc(c.hz)} ${esc(c.py)} = ${plus(c)}`).join(' · ')}</p>`
          + (traps.length ? `<p class="note fm-sum">${traps.map((c) => `${esc(c.hz)} có hình ${esc(shapes.join('/'))} nhưng tra bộ ${esc(radOf(c).zh)}`).join(' · ')}</p>` : ''));
        after(ok, res);
      }
    }

    /* --- 聲 Tìm bộ gợi âm --- */
    function showSound(q) {
      let done = false;
      app.innerHTML = `<div class="gm-full pt-full v2">${hud()}
        ${arena('parts', `${Scene.html('parts', Scene.lit(streak))}${timeBar('pt-clock')}<div class="sd-q"><span class="sd-hz zh no-tone">${esc(q.hz)}</span><span class="sd-py${hard ? ' hide' : ''}">${esc(q.py)}</span><span class="note">${esc(q.vi)}</span></div>
        <p class="sd-ask">Bộ phận nào <b>gợi âm đọc</b>? <span class="note">(thứ tự viên được xáo)</span></p>
        <div class="sd-opts" id="sd-opts">${shuffle([0, 1]).map((i) => `<button class="pt-piece sd-p" data-i="${i}">${pieceIn(q.parts[i], true)}</button>`).join('')}</div>
        <div id="sd-out"></div>`)}
        <div class="or-acts" id="pt-acts"></div>
      </div>`;
      bind('.sd-hz', .9);
      const ck = clock('pt-clock', TIME.parts('sound', hard), () => pick(null));
      $('#sd-opts').addEventListener('click', (e) => { const el = e.target.closest('.sd-p'); if (el) pick(el); });
      function pick(el) {
        if (done) return; done = true; ck.stop();
        const ok = !!el && +el.dataset.i === q.s;
        $$('.sd-p').forEach((x) => x.classList.add(+x.dataset.i === q.s ? 'snd' : 'mean'));
        if (!ok && el) el.classList.add('wrong');
        $('.sd-py').classList.remove('hide');
        $$('.sd-p .pt-ppy').forEach((x) => x.classList.remove('hide'));
        sayAns(q.hz);
        $('#sd-out').innerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Đúng rồi!' : el ? 'Chưa đúng.' : 'Hết giờ.'}</b>${explain(q)}</div>`; showIn($('#sd-out'));
        after(ok, [[q, ok]]);
      }
    }

    function finish() {
      lastSong = null; Music.stop();
      G.parts.bm = G.parts.bm || {};
      const prev = G.parts.bm[mode] || 0;
      if (right > prev) G.parts.bm[mode] = right;
      scoreRun('parts', mode, right);
      if (mode === 'build' && right > (G.parts.best || 0)) G.parts.best = right;
      saveG();
      const nk = DATA.bj.filter((c) => known(c.hz)).length;
      resultScreen({
        zh: '部', c: 0, big: String(right), stars: starsN(right), win: right > prev,
        sub: `${esc(PMODE[mode])} · chuỗi dài nhất ${bestStreak} · Sổ chữ: đã thuộc ${nk}/${DATA.bj.length}`,
        againLabel: 'Lượt mới', again: () => playParts(mode, lv, cx, hard, src), home: '#/parts', homeLabel: 'Đổi chế độ',
        listTitle: 'Chữ cần ôn', listNote: wrong.length ? 'Lượt sau sẽ hỏi lại các chữ này trước.' : 'Không có chữ nào sai.',
        list: wrong.map(charRow).join('') || ' '
      });
    }
    show();
  }

  /* --- 部首 Học bộ thủ: 214 bộ thủ Khang Hy, thẻ hỏi đáp có lặp lại ngắt quãng ---
     G.rad.k {số bộ: [bậc, ngày đến hạn]}; đúng → lên bậc, hẹn 1·3·7·14·30·60 ngày; sai → về bậc 0, hỏi lại ngay lượt sau.
     Thứ tự bộ mới: bộ có nhiều chữ TOCFL trước. "Thường gặp" = bộ có từ 5 chữ TOCFL trở lên. */
  const RAD_GAP = [1, 3, 7, 14, 30, 60];
  const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const rk = () => ((G.rad = G.rad || { ask: 'zh', set: 'common', k: {} }).k = G.rad.k || {});
  const radList = (set) => Object.keys(DATA.bjRad).map(Number).filter((n) => set === 'all' || DATA.bjRad[n].n >= 5)
    .sort((a, b) => DATA.bjRad[b].n - DATA.bjRad[a].n || a - b);
  const radDue = (list) => list.filter((n) => rk()[n] && rk()[n][1] <= dayNo());
  const radKnown = (list) => list.filter((n) => rk()[n] && rk()[n][0] >= 2).length;
  const radMain = (n) => radShapes(n)[0] || '';
  const radAlt = (n) => radShapes(n).slice(1).join(' ');
  const radMean = (R) => `${R.hv} · ${R.vi}`;
  const radPy = (R) => (R.py ? `<span class="pt-py">${esc(R.py)}</span> · ` : '');
  /* Biến thể của bộ thủ (người dùng 2026-12-19, chỉ bản máy tính ≥ 960px): dạng, tên gọi, vị trí, nghĩa, chữ ví dụ có nghĩa.
     Dữ liệu: bujian.json rad[n].var từ bảng VAR trong tools/build_bujian.py. */
  const varEx = (v) => v.ex.map((e) => `<span class="rd-vx"><span class="zh no-tone">${esc(e.hz)}</span> ${esc(e.vi || '')}</span>`).join('');
  const radVar = (n) => {
    const V = DATA.bjRad[n].var;
    return V ? `<div class="rd-var pc-only"><p class="note">Biến thể (dạng khi làm bộ phận):</p>${V.map((v) => `<div class="rd-vr"><span class="zh no-tone rd-vf">${esc(v.f)}</span>
      <span><b>${esc(v.ten)}</b> · <span class="note">${esc(v.vt)}</span><br>${esc(v.y)}<span class="rd-vxs">${varEx(v)}</span></span></div>`).join('')}</div>` : '';
  };
  const radEx = (n) => {
    const R = DATA.bjRad[n];
    const ex = (R.ex || []).map((e) => `<button class="rd-ex" data-say="${esc(e.hz)}"><span class="zh">${esc(e.hz)}</span><span class="py-line">${esc(e.py)}</span>${e.vi ? `<span class="note">${e.w ? `<span class="zh no-tone">${esc(e.w)}</span>: ` : ''}${esc(e.vi)}</span>` : ''}</button>`).join('');
    return ex ? `<p class="note">Chữ hay gặp (chạm để nghe):</p><div class="rd-exs">${ex}</div>` : '<p class="note">Không có chữ TOCFL nào tra bộ này; vẫn nên biết để tra từ điển.</p>';
  };
  function radCard(n) {
    const R = DATA.bjRad[n], pic = HX ? HX.pic(n) : '';
    return `<div class="rd-card"><div class="rd-head">${pic ? `<span class="rd-pic run">${pic}</span>` : ''}<span class="zh no-tone rd-big">${esc(radMain(n))}</span><span><b>Bộ ${n} · ${radPy(R)}${esc(R.hv)}</b><br>${esc(R.vi)}${radAlt(n) ? `<br><span class="note${DATA.bjRad[n].var ? ' pc-hide' : ''}">Dạng khi làm bộ phận: <span class="zh no-tone">${esc(radAlt(n))}</span></span>` : ''}<br><span class="note">${R.st} nét · ${R.n} chữ TOCFL thuộc bộ này</span></span></div>
      ${radVar(n)}
      ${radEx(n)}</div>`;
  }
  function viewRad(arg) {
    G.rad = G.rad || { ask: 'zh', set: 'common', k: {} };
    if (arg === 'bang') { viewRadTable(); return; }
    const list = radList(G.rad.set || 'common'), all = radList('all');
    const due = radDue(list).length;
    startScreen({
      back: '#/', zh: '首', c: 2, title: 'Học bộ thủ', desc: 'Nhớ 214 bộ thủ: hình, âm Hán Việt, nghĩa và chữ hay gặp. Mỗi lượt 10 thẻ; thẻ đến hạn ôn hỏi trước, thẻ sai hỏi lại lượt sau.',
      opts: [
        { id: 'ask', label: 'Hỏi', items: [['zh', 'Hình → nghĩa'], ['vi', 'Nghĩa → hình']], cur: G.rad.ask || 'zh', set: (v) => { G.rad.ask = v; } },
        { id: 'set', label: 'Bộ', items: [['common', 'Thường gặp (' + radList('common').length + ')'], ['all', 'Đủ 214']], cur: G.rad.set || 'common', set: (v) => { G.rad.set = v; saveG(); viewRad(); } }
      ],
      best: `<span class="pt-book"><span class="pt-bar"><i data-p="${Math.round(radKnown(all) * 100 / all.length)}"></i></span><span>Đã nhớ <b>${radKnown(all)}</b>/214 bộ</span></span>${due ? ` · Đến hạn ôn <b>${due}</b>` : ''}`,
      time: () => `Mỗi thẻ <b>${TIME.rad(G.rad.ask || 'zh')} giây</b>`,
      note: 'Đã nhớ = trả lời đúng ít nhất 2 lần liền. Bộ thủ là phần tra từ điển (Khang Hy); dạng trong ngoặc là hình khi bộ đứng làm bộ phận, ví dụ 水 → 氵.',
      go: () => playRad(G.rad.ask || 'zh', G.rad.set || 'common')
    });
    const bar = $('.pt-bar i'); if (bar) bar.style.width = bar.dataset.p + '%';
    const nv = Object.values(DATA.bjRad).filter((R) => R.var).length;
    if (HX) HX.load().catch(() => {}); // hình nhỏ trong thẻ giải thích; chưa tải kịp thì thẻ vẫn như cũ
    $('#gm-go').insertAdjacentHTML('afterend', `${HX ? '<a class="btn gm-go2" href="#/hinh">Coi 214 bộ thủ bằng hình</a>' : ''}<a class="btn gm-go2 pc-only" href="#/radicals/bang">Bảng 214 bộ thủ · ${nv} bộ có biến thể</a>`);
  }
  // Bảng tra 214 bộ thủ và biến thể: chỉ bản máy tính (màn hình ≥ 960px)
  function viewRadTable() {
    const f = G.rad.tf || 'var';
    const all = Object.keys(DATA.bjRad).map(Number).sort((a, b) => a - b);
    const ns = all.filter((n) => f === 'all' || DATA.bjRad[n].var);
    const row = (n) => {
      const R = DATA.bjRad[n], V = R.var || [];
      return `<div class="rt-row"><span class="rt-n">${n}</span><span class="zh no-tone rt-zh">${esc(radMain(n))}</span>
        <span>${radPy(R)}<b>${esc(R.hv)}</b><br><span class="note">${esc(R.vi)} · ${R.st} nét</span></span>
        <span class="rt-vs">${V.length ? V.map((v) => `<span class="rt-v"><span class="zh no-tone rd-vf">${esc(v.f)}</span><span><b>${esc(v.ten)}</b> · <span class="note">${esc(v.vt)}</span><br>${esc(v.y)}<span class="rd-vxs">${varEx(v)}</span></span></span>`).join('') : '<span class="note">Không có biến thể</span>'}</span></div>`;
    };
    app.innerHTML = `${back('#/radicals', 'Học bộ thủ')}
      <div class="rt-page"><h1>Bảng bộ thủ và biến thể</h1>
      <p class="note pc-hide">Bảng này dành cho bản máy tính (màn hình rộng). Trên điện thoại, biến thể hiện ở thẻ giải thích khi mở trên máy tính.</p>
      <div class="pc-only"><div class="gm-picks" id="rt-f">${[['var', 'Bộ có biến thể (' + all.filter((n) => DATA.bjRad[n].var).length + ')'], ['all', 'Đủ 214 bộ']].map(([v, l]) => `<button class="gm-pick${v === f ? ' on' : ''}" data-v="${v}">${esc(l)}</button>`).join('')}</div>
      <div class="card rt-table"><div class="rt-row rt-headr"><span>Số</span><span>Bộ</span><span>Hán Việt · nghĩa</span><span>Biến thể · tên gọi · vị trí · nghĩa · chữ ví dụ</span></div>${ns.map(row).join('')}</div></div></div>`;
    $('#rt-f').addEventListener('click', (e) => { const b = e.target.closest('.gm-pick'); if (!b) return; sfx('tap'); G.rad.tf = b.dataset.v; saveG(); viewRadTable(); });
  }
  const radSame = (a, b) => DATA.bjRad[a].hv === DATA.bjRad[b].hv || DATA.bjRad[a].vi === DATA.bjRad[b].vi || radMain(a) === radMain(b);
  // bốn ô cho một bộ thủ; nhiễu ưu tiên bộ có số nét gần bằng (hình dễ nhầm hơn)
  function radOpts(q) {
    const st = (x) => Math.abs(DATA.bjRad[x].st - DATA.bjRad[q].st), out = [];
    shuffle(radList('all').filter((x) => x !== q && !radSame(x, q))).sort((a, b) => st(a) - st(b))
      .forEach((x) => { if (out.length < 3 && !out.some((y) => radSame(x, y))) out.push(x); });
    return shuffle([q].concat(out));
  }
  function playRad(ask, set) {
    const list = radList(set), k = rk(), N = 10;
    const due = radDue(list).sort((a, b) => k[a][1] - k[b][1]);
    const fresh = list.filter((n) => !k[n]);
    const rest = list.filter((n) => k[n] && !due.includes(n)).sort((a, b) => k[a][0] - k[b][0] || k[a][1] - k[b][1]);
    const qs = due.concat(fresh, rest).slice(0, N);
    let n = 0, right = 0;
    const wrong = [];
    music('parts');
    function show() {
      const q = qs[n], R = DATA.bjRad[q];
      const opts = radOpts(q);
      const st = k[q] ? `<span class="pt-step">${k[q][1] <= dayNo() ? 'Ôn lại' : 'Củng cố'}</span>` : '<span class="pt-step">Bộ mới</span>';
      const head = ask === 'zh'
        ? `<div class="rd-q zh no-tone">${esc(radMain(q))}</div><p class="note">${st}${radPy(R)}${radAlt(q) ? 'Dạng bộ phận: <span class="zh no-tone">' + esc(radAlt(q)) + '</span> · ' : ''}${R.st} nét</p>`
        : `<p class="or-vi">${esc(radMean(R))}</p><p class="note">${st}${radPy(R)}Chọn hình bộ thủ</p>`;
      app.innerHTML = `<div class="gm-full pt-full v2">${hudBar('rd-stop', [['Thẻ', `<b>${n + 1}</b>/${qs.length}`], ['Đúng', `<b>${right}</b>`], ['Sai', `<b>${n - right}</b>`]])}
        ${arena('rad', `${Scene.html('rad', Scene.lit(right))}${timeBar('rd-clock')}<div class="card or-q rd-qc">${head}</div>
        <div id="rd-out"></div>
        <div class="ls-opts rd-opts${ask === 'zh' ? ' txt' : ''}" id="rd-opts">${opts.map((x) => `<button class="ls-opt rd-o${ask === 'vi' ? ' zh no-tone gl' : ''}" data-n="${x}">${esc(ask === 'zh' ? radMean(DATA.bjRad[x]) : radMain(x))}</button>`).join('')}</div>`)}
        <div class="or-acts" id="rd-acts"></div></div>`;
      fitFull(); Scene.at($('.gm-arena'), .58);
      $('#rd-stop').addEventListener('click', viewRad);
      let done = false;
      const ck = clock('rd-clock', TIME.rad(ask), () => pick(null));
      sayNo(n + 1);
      $('#rd-opts').addEventListener('click', (e) => { const b = e.target.closest('.rd-o'); if (b) pick(b); });
      function pick(b) {
        if (done) return; done = true; ck.stop();
        const ok = !!b && +b.dataset.n === q;
        $$('.rd-o').forEach((x) => x.classList.add(+x.dataset.n === q ? 'hit' : 'off'));
        if (!ok && b) b.classList.add('wrong');
        sfx(ok ? 'ok' : 'bad');
        const r = k[q] || [0, 0];
        if (ok) { right++; r[1] = dayNo() + RAD_GAP[Math.min(r[0], RAD_GAP.length - 1)]; r[0]++; } else { r[0] = 0; r[1] = dayNo(); if (!wrong.includes(q)) wrong.push(q); }
        k[q] = r; note('rad', q, ok); saveG();
        Scene.light(right); deskPush(radMain(q), 'Bộ ' + q + ' · ' + radMean(R), ok);
        $('#rd-out').innerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Đúng rồi!' : b ? 'Chưa đúng.' : 'Hết giờ.'}</b>${radCard(q)}</div>`;
        $('#rd-acts').innerHTML = `<button class="btn primary" id="rd-next">${n + 1 < qs.length ? 'Thẻ tiếp' : 'Xem kết quả'}</button>`;
        $('#rd-next').addEventListener('click', () => { n++; if (n < qs.length) show(); else finish(); });
        sayAns(/[\u4e00-\u9fff]/.test(radMain(q)) ? radMain(q) : ''); if (ok || !retap('#rd-next', '#rd-opts .hit')) autoNext('#rd-next', n + 1 < qs.length, ok);
      }
    }
    function finish() {
      lastSong = null; Music.stop();
      const all = radList('all');
      resultScreen({
        zh: '首', c: 2, big: `${right}/${qs.length}`, stars: right === qs.length ? 3 : right >= qs.length - 3 ? 2 : right ? 1 : 0, win: right === qs.length,
        sub: `Học bộ thủ · đã nhớ ${radKnown(all)}/214 bộ`,
        againLabel: 'Lượt mới', again: () => playRad(ask, set), home: '#/radicals', homeLabel: 'Đổi cách hỏi',
        listTitle: 'Bộ cần ôn', listNote: wrong.length ? 'Các bộ này sẽ được hỏi lại đầu lượt sau.' : 'Không có bộ nào sai.',
        list: wrong.map((x) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(radMain(x))} <span class="note">&nbsp;${esc(radAlt(x))}</span></div><div class="note">Bộ ${x} · ${esc(radMean(DATA.bjRad[x]))}</div></div></div>`).join('') || ' '
      });
    }
    if (!qs.length) { viewRad(); return; }
    show();
  }

  /* =====================================================================
     4 · 聽音 Nghe chọn chữ
     Nghe một từ, chọn đúng chữ Hán trong 4 thẻ. Thẻ nhiễu ưu tiên từ đọc gần giống (cùng âm khác thanh, cùng vần),
     nên phải nghe kỹ thanh điệu. Nghe lại / nghe chậm không giới hạn. Trả lời trong 5 giây được thêm điểm.
     ===================================================================== */
  const bare = (py) => py.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/[^a-z]/g, '');
  function viewListen() {
    const lv = G.listen.lv || 2;
    startScreen({
      life: 'listen', zh: '聽', c: 1, title: 'Nghe chọn chữ', desc: 'Nghe từ rồi chạm đúng chữ Hán. Thẻ nhiễu đọc gần giống nhau, phải nghe rõ thanh điệu. Đúng và kịp giờ thì chơi tiếp không giới hạn; sai hoặc hết giờ mất một mạng, hết mạng là hết ván.',
      opts: [
        { id: 'lv', label: 'Cấp TOCFL', items: LV7, cur: lv, set: (v) => { G.listen.lv = +v; } },
        { id: 'show', label: 'Thẻ hiện', items: [['hz', 'Chữ Hán'], ['py', 'Chữ + pinyin']], cur: G.listen.show || 'hz', set: (v) => { G.listen.show = v; } }
      ],
      best: G.listen.best[lv] ? `Kỷ lục ${TOC[lv] || ''}: <b>${G.listen.best[lv]}</b> điểm` : '',
      time: () => `Mỗi từ <b>${TIME.listen(G.listen.lv || 2, G.listen.show || 'hz')} giây</b> (cấp cao ít giờ hơn; hiện pinyin bớt 2 giây)`,
      note: window.speechSynthesis ? 'Cần bật âm lượng. Từ nghe nhầm sẽ gặp lại ở ván sau.' : 'Máy này chưa có giọng đọc tiếng Trung nên trò này chưa chơi được.',
      duel: 'listen',
      go: () => loadThen(needLv(G.listen.lv || 2), () => playListen(G.listen.lv || 2, G.listen.show || 'hz'), 'Chưa Tải Được Từ Cấp C.')
    });
  }

  // bốn thẻ cho một từ: ba thẻ nhiễu đọc gần giống nhất trong cùng cấp hoặc cấp kề dưới
  const lsPool = (lv) => DATA.tones.filter((w) => w.lv <= lv && w.lv >= Math.max(1, lv - 1));
  function lsOpts(w, pool) {
    const b = bare(w.py), len = w.hz.length, used = new Set([w.hz]);
    const pyN = (x) => x.normalize('NFC').toLowerCase().replace(/[^a-zà-ǜ]/g, '');
    pool.forEach((x) => { if (pyN(x.py) === pyN(w.py)) used.add(x.hz); }); // đồng âm hoàn toàn: nghe không phân biệt được
    const sameB = pool.filter((x) => x.hz !== w.hz && bare(x.py) === b);
    const vowel = (s) => s.replace(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/, '');
    const nearB = pool.filter((x) => x.hz !== w.hz && x.hz.length === len && bare(x.py) !== b && (vowel(bare(x.py)) === vowel(b) || x.hz[0] === w.hz[0] || x.hz[len - 1] === w.hz[len - 1]));
    const same = pool.filter((x) => x.hz.length === len);
    const out = [];
    for (const src of [shuffle(sameB), shuffle(nearB), shuffle(same)]) for (const x of src) { if (out.length >= 3) break; if (!used.has(x.hz)) { used.add(x.hz); out.push(x); } }
    return shuffle(out.concat(w));
  }
  function playListen(lv, show) {
    const pool = lsPool(lv);
    const words = fresh('listen', pool.filter((w) => w.lv === lv), (w) => w.hz);
    const N = words.length;
    let n = 0, score = 0, right = 0, streak = 0, t0 = 0, lives = livesOf('listen');
    const L0 = lives, wrong = [];
    music('listen');
    const light = () => Math.min(streak, 6) / 6; // đúng liên tiếp thì trời sáng dần
    function showQ() {
      t0 = 0;   // chưa đọc từ thì chưa cho chọn
      const w = words[n], os = lsOpts(w, pool);
      let done = false;
      app.innerHTML = `<div class="gm-full ls-full v2">
        ${hudBar('ls-stop', [['Mạng', hearts(lives, L0)], ['Điểm', `<b>${score}</b>`], ['Chuỗi', `<b>${streak}</b>`, '', 'pt-streak' + (streak >= 3 ? ' hot' : '')]])}
        ${arena('listen', `${Lobby.dawn('play', light())}${timeBar('ls-clock')}
        <div class="ls-stage"><button class="ls-ear" id="ls-play" aria-label="Nghe lại">${ic('vol')}</button><div class="ls-ans" id="ls-ans" aria-live="polite"><span class="zh no-tone">第${n + 1}題</span></div></div>
        <div class="ls-opts" id="ls-opts">${os.map((o, i) => `<button class="ls-opt" data-i="${i}" style="--len:${o.hz.length}"><span class="zh no-tone">${esc(o.hz)}</span>${show === 'py' ? `<span class="ls-py">${esc(o.py)}</span>` : ''}</button>`).join('')}</div>
        <div id="ls-out"></div>`)}
        <div class="or-acts" id="ls-acts"><button class="btn" id="ls-slow">Nghe chậm</button></div>
      </div>`;
      fitFull(); Lobby.sky($('#ls-play'));
      $('#ls-stop').addEventListener('click', () => stopRun(right || lives < L0, finish, viewListen));
      const play = (rate) => { const st = $('.ls-stage'); st.classList.remove('on'); void st.offsetWidth; st.classList.add('on'); speak(w.hz, rate); };
      $('#ls-play').addEventListener('click', () => play());
      $('#ls-slow').addEventListener('click', () => play(0.55));
      let ck = null;
      setTimeout(() => sayNo(n + 1, () => { if (!$('#ls-clock') || ck || done) return; play(); t0 = gnow(); ck = clock('ls-clock', TIME.listen(lv, show), () => pick(null)); }), 350);
      $('#ls-opts').addEventListener('click', (e) => { const el = e.target.closest('.ls-opt'); if (el && t0) pick(el); });
      function pick(el) {
        if (done) return; done = true; if (ck) ck.stop();
        const o = el ? os[+el.dataset.i] : null, ok = o === w, fast = gnow() - t0 < 5000;
        $$('.ls-opt').forEach((x) => { const oo = os[+x.dataset.i]; x.classList.add(oo === w ? 'hit' : 'off'); x.insertAdjacentHTML('beforeend', show === 'py' ? '' : `<span class="ls-py">${esc(oo.py)}</span>`); });
        if (!ok && el) el.classList.add('wrong');
        $('#ls-opts').classList.add('done'); sfx(ok ? 'ok' : 'bad');
        mark('listen', w.hz, ok);
        if (ok) { right++; streak++; score += 10 + (fast ? 5 : 0) + Math.min(streak - 1, 5) * 2; }
        else { streak = 0; lives--; lifeUI(lives, L0); wrong.push([w, o]); }
        const word = w.hz.split('').map((ch, k) => `<span class="t${w.tn[k]}">${esc(ch)}</span>`).join(''), msg = ok ? (fast ? 'Đúng, nhanh! +' + (15 + Math.min(streak - 1, 5) * 2) : 'Đúng rồi!') : o ? 'Bạn chọn ' + esc(o.hz) + ' (' + esc(o.py) + ')' : 'Hết giờ.';
        // chữ đúng hiện ngay trên mặt hồ; máy tính có thêm thẻ giải thích ở cột phải
        $('.ls-stage').classList.add(ok ? 'ok' : 'bad'); $('.dawn.play').style.setProperty('--sun', light());
        $('#ls-ans').innerHTML = `<b class="ls-msg">${msg}</b><div class="zh ls-w">${word}</div><div class="py-line">${esc(w.py)}</div><div class="note">${lvTag(w.lv)}${esc(w.vi)}</div>`;
        $('#ls-out').innerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}"><b>${msg}</b>
          <div class="exr"><div class="exr-t"><div class="zh exr-zh">${word}</div><div class="py-line">${esc(w.py)}</div><div class="note">${lvTag(w.lv)}${esc(w.vi)}</div></div>${sayBtn(w.hz)}</div></div>`;
        const go = lives > 0 && n + 1 < N;
        $('#ls-acts').innerHTML = endBtn('ls-next', go, true, 'Từ tiếp');
        $('#ls-next').addEventListener('click', () => { if (go) { n++; showQ(); } else finish(); });
        sayAns(w.hz); if (ok || !retap('#ls-next', '#ls-opts .hit')) autoNext('#ls-next', go, ok);
      }
    }
    function finish() {
      lastSong = null; Music.stop();
      const prev = G.listen.best[lv] || 0, rec = score > prev;
      if (rec) G.listen.best[lv] = score; scoreRun('listen', lv, score); saveG();
      resultScreen({
        zh: '聽', c: 1, big: String(score), stars: starsN(right), win: rec,
        sub: `Đúng ${right} từ · ${rec ? (prev ? 'Kỷ lục mới!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + prev}`,
        again: () => playListen(lv, show), home: '#/listen', homeLabel: 'Đổi cấp',
        listTitle: 'Từ nghe nhầm', listNote: wrong.length ? 'Ván sau sẽ hỏi lại các từ này trước.' : 'Không nghe nhầm từ nào.',
        list: wrong.map(([w, o]) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(w.hz)} <span class="note">&nbsp;${o ? '≠ ' + esc(o.hz) + ' ' + esc(o.py) : 'hết giờ'}</span></div><div class="py-line">${esc(w.py)}</div><div class="note">${lvTag(w.lv)}${esc(w.vi)}</div></div>${sayBtn(w.hz)}</div>`).join('') || ' '
      });
    }
    showQ();
  }

  /* =====================================================================
     播 Nghe hội thoại (2.13.0; người dùng 2026-12-22 "Trò mới: nghe đoạn hội thoại hoặc thông báo rồi chọn đáp án trong 10 giây",
     "Trò này không phân biệt cấp độ, nếu khó thì tăng lên, sau khi kết thúc tính điểm tocfl")
     Theo đề nghe TOCFL trên máy tính: bài đọc một lần, đọc câu hỏi, rồi có 10 giây; không nghe lại, không quay lại câu trước.
     Không có nút chọn cấp. Mỗi câu trả lời làm máy ước lại sức nghe và chọn bài khó hơn hoặc dễ hơn; hết ván đổi ra thang điểm nghe 0–700 của TOCFL.
     Bài ở games/data/conv.json, sinh bằng tools/build_conv.py từ tools/conv/*.txt.
     ===================================================================== */
  // điểm tối thiểu từng cấp của phần nghe (tocfl.edu.tw, bài thi thích ứng trên máy tính)
  const CV_CUT = [[355, 'A1', '入門級'], [435, 'A2', '基礎級'], [480, 'B1', '進階級'], [555, 'B2', '高階級'], [600, 'C1', '流利級'], [655, 'C2', '精通級']];
  const CV_HARD = [0, 325, 405, 455, 525, 580, 635], CV_MIN = 8;   // độ khó của bài từng cấp trên cùng thang điểm; ít nhất 8 câu mới tính điểm
  const CV_RATE = [0, 0.82, 0.88, 0.94, 1, 1, 1];           // tốc độ đọc theo cấp
  const CV_KIND = { 廣播: 'Thông báo', 校園廣播: 'Thông báo ở trường', 留言: 'Lời nhắn', 新聞: 'Tin tức', 新聞分析: 'Phân tích tin tức', 新聞評論: 'Bình luận tin tức', 評論: 'Bình luận', 天氣報告: 'Dự báo thời tiết',
    廣播節目: 'Chương trình phát thanh', 演講: 'Bài nói chuyện', 說明會: 'Buổi giải thích', 介紹: 'Bài giới thiệu', 導覽: 'Hướng dẫn tham quan', 廣告: 'Quảng cáo', 訪談: 'Phỏng vấn', 一段話: 'Một người kể' };
  const cvRow = (s, C = CV_CUT) => C.filter((c) => s >= c[0]).pop();
  const cvLevel = (s, C) => (cvRow(s, C) || [0, 'dưới A1'])[1];
  let cvP = null;
  const cvLoad = () => cvP || (cvP = fetch(dataUrl('data/conv.json'), SITE.ver ? {} : { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('conv'); return r.json(); })
    .then((d) => { DATA.conv = d.units; }).catch((e) => { cvP = null; throw e; }));
  /* Ước sức nghe từ các câu đã trả lời: mỗi câu là [độ khó, đúng 1 | sai 0]. Đoán mò trúng 1/4 đã tính vào.
     Trả về [điểm, sai số]; chưa có câu nào thì là khoảng giữa thang. */
  function cvEst(ans) {
    let w = 0, m = 0, v = 0; const P = [];
    for (let t = 150; t <= 720; t += 5) {
      let p = Math.exp(-((t - 440) ** 2) / (2 * 120 ** 2));
      for (const [b, ok] of ans) { const c = 0.22 + 0.78 / (1 + Math.exp((b - t) / 50)); p *= ok ? c : 1 - c; }
      P.push([t, p]); w += p; m += t * p;
    }
    m /= w; P.forEach(([t, p]) => { v += (t - m) ** 2 * p; });
    return [Math.max(190, Math.min(700, Math.round(m))), Math.sqrt(v / w)];
  }
  /* Đọc nhiều câu nối nhau, vai nam giọng nam, vai nữ giọng nữ (cùng cách chọn giọng với khung chat Giao tiếp, games/talk.js).
     Câu dài cắt theo dấu câu: Chrome tự ngắt giọng Google khi một lần đọc quá 15 giây.
     lines: [{ t, man, rate }]; at(i) lúc bắt đầu câu i; end() khi đọc hết; dead() khi máy không đọc được. */
  const Cast = (() => {
    const MALE = /ct[de]-|zhiwei|yunjhe|eddy|reed|rocko|grandpa/i;
    let turn = 0, hold = null; // hold: giữ câu đang đọc, không thì Chrome có thể dọn mất và không báo đọc xong
    function voiceFor(man) {
      const n = (v) => v.lang.replace('_', '-').toLowerCase();
      const tw = ['zh-tw', 'zh-hant', 'cmn-hant', 'cmn-tw', 'zh'].map((c) => voices.filter((v) => n(v).startsWith(c))).find((l) => l.length) || [];
      const same = tw.filter((v) => MALE.test(v.name + v.voiceURI) === man), of = (l) => l.find((v) => /google/i.test(v.name)) || l[0];
      return [of(same) || of(tw), same.length > 0];
    }
    function chop(t) {
      const out = [];
      for (const s of t.match(/[^。！？；]+[。！？；]*[」』]*/g) || [t]) for (const x of s.length > 48 ? s.match(/.{1,40}(?:，|、|：|$)|.{1,40}/g) : [s]) {
        if (out.length && out[out.length - 1].length + x.length <= 36) out[out.length - 1] += x; else out.push(x);
      }
      return out;
    }
    const stop = () => { turn++; hold = null; hush(); };
    function run(lines, { at, end, dead } = {}) {
      stop();
      const me = turn, SS = window.speechSynthesis, list = lines.flatMap((l, i) => chop(l.t).map((t, k) => ({ t, i, first: !k, man: !!l.man, rate: l.rate || 1 })));
      const fail = () => { if (me !== turn) return; stop(); if (dead) dead(); };
      if (!SS) { setTimeout(fail, 0); return; }
      Music.duck(true);
      const next = (k, again) => {   // again: lần gọi lại khi máy im
        if (me !== turn) return;
        if (k >= list.length) { stop(); if (end) end(); return; }
        const p = list[k], [v, real] = voiceFor(p.man), u = hold = new SpeechSynthesisUtterance(p.t.replace(/……/g, '，'));
        u.lang = 'zh-TW'; if (v) u.voice = v; u.rate = p.rate; u.pitch = p.man && !real ? 0.6 : 1;
        let begun = 0, over = false; const t0 = performance.now();
        const done = () => { if (over || me !== turn) return; over = true; clearTimeout(tm); const more = list[k + 1]; setTimeout(next, more && more.first ? 420 : 60, k + 1); };
        u.onstart = () => { begun = 1; };
        u.onend = () => { if (!begun && p.t.length > 3 && performance.now() - t0 < 200) { fail(); return; } done(); };   // báo xong ngay mà chưa đọc: máy không có giọng
        u.onerror = (e) => { if (over || me !== turn) return; if (e && /interrupted|canceled/.test(e.error)) return; fail(); };
        if (!again) setTimeout(() => { if (over || begun || me !== turn) return; over = true; clearTimeout(tm); SS.cancel(); setTimeout(next, 90, k, true); }, SAY_WAIT); // máy im: gọi lại một lần
        const tm = setTimeout(() => { if (over || me !== turn) return; if (!begun) { fail(); return; } SS.cancel(); done(); }, 4500 + p.t.length * 420 / p.rate); // có máy không báo đọc xong
        if (p.first && at && !again) at(p.i);
        if (SS.paused) SS.resume();
        SS.speak(u);
      };
      setTimeout(next, 90, 0); // Chrome Android nuốt câu nếu đọc ngay sau cancel
    }
    return { run, stop };
  })();

  // thang điểm: vạch của từng cấp và chỗ mình đang đứng
  function cvScale(s, C = CV_CUT) {
    const lo = 300, hi = 700, x = (v) => ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * 100).toFixed(1), now = cvLevel(s, C);
    return `<div class="cv-scale" role="img" aria-label="${s} trên 700, cấp ${now}"><div class="cv-bar"><i style="--x:${x(s)}%"></i>${C.map((c) => `<u style="--x:${x(c[0])}%"></u>`).join('')}</div>
      <div class="cv-marks">${C.map((c, i) => `<span class="${c[1] === now ? 'on' : ''}" style="--x:${x((c[0] + (C[i + 1] || [hi])[0]) / 2)}%"><b>${c[1]}</b><small>${c[0]}</small></span>`).join('')}</div></div>`;
  }

  function viewConv() {
    const L = G.conv.last;
    cvLoad().catch(() => {});
    startScreen({
      zh: '播', c: 1, title: 'Nghe hội thoại', desc: 'Nghe hội thoại, thông báo, tin tức như đề TOCFL rồi chọn đáp án. Không cần chọn cấp: đúng thì bài sau khó hơn, sai thì dễ lại. Hết ván máy tính điểm nghe TOCFL và báo bạn đang ở cấp nào.',
      opts: [{ id: 'len', label: 'Độ dài', items: [[12, '12 câu'], [20, '20 câu'], [35, '35 câu, như thi']], cur: G.conv.len || 20, set: (v) => { G.conv.len = +v; } }],
      best: L ? `Lần gần nhất: <b>${L.s}</b>/700 (${esc(cvLevel(L.s))}) · Cao nhất: <b>${G.conv.best.all || L.s}</b>` : '',
      time: () => `Mỗi câu <b>${TIME.conv} giây</b> sau khi đọc xong câu hỏi, cả ván khoảng ${{ 12: 7, 20: 12, 35: 20 }[G.conv.len] || 12} phút`,
      note: window.speechSynthesis ? 'Bật âm lượng. Bài chỉ đọc một lần, bốn đáp án hiện sẵn để đọc trước. Trả lời xong mới xem được lời thoại, pinyin, nghĩa và nghe lại từng câu. Càng nhiều câu thì điểm càng sát. Bài làm sai sẽ gặp lại ở ván sau.' : 'Máy này chưa có giọng đọc tiếng Trung nên trò này chưa chơi được.',
      go: () => loadThen(cvLoad(), () => playConv(G.conv.len || 20), 'Chưa Tải Được Bài Nghe.')
    });
  }

  function playConv(LEN) {
    const U = DATA.conv, used = new Set(), ans = [], wrong = [], S = seenOf('conv');
    let n = 0, right = 0, streak = 0, ck = null, tmr = 0, ended = false;
    // ván đầu bắt đầu quanh A2; ván sau bắt đầu thấp hơn điểm lần trước một chút
    let aim = G.conv.last ? Math.max(330, Math.min(600, G.conv.last.s - 35)) : 405, u = null, kinds = [];
    music('conv');
    const meter = () => `<span class="cv-lv" role="img" aria-label="Độ khó ${Math.round(hard() * 100)} phần trăm"><i style="--v:${hard().toFixed(3)}"></i></span>`;
    const hard = () => Math.max(0.06, Math.min(1, (aim - 310) / (640 - 310)));
    function pick() {
      const left = LEN - n, d = today();
      const cost = (x) => {
        const r = S[x.id];
        return Math.abs(CV_HARD[x.lv] + (x.k === 'p' ? 8 : x.k === 'r' ? -8 : 0) - aim) + Math.random() * 14 + (r ? (r[1] ? (d - r[0] < 7 ? 45 : 10) : -14) : 0) + (kinds[0] === x.k && kinds[1] === x.k ? 16 : 0);
      };
      const list = U.filter((x) => !used.has(x.id) && x.q.length <= left);
      return list.map((x) => [cost(x), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1])[0];
    }
    const quit = () => { clearTimeout(tmr); if (ck) ck.stop(); Cast.stop(); document.removeEventListener('keydown', onKey); cleanup = null; };
    let answer = null;
    const onKey = (e) => { if (e.ctrlKey || e.metaKey || e.altKey) return; const i = optIdx(e, 4); if (i >= 0 && answer) { e.preventDefault(); answer(i); } };
    document.addEventListener('keydown', onKey);
    cleanup = quit;
    const nextUnit = () => { u = pick(); if (n >= LEN || !u) { finish(); return; } used.add(u.id); kinds = [u.k, kinds[0]]; show(); };

    function show() {
      const Q = u.q, from = n + 1, talk = u.s.map((l) => ({ t: l[1], man: l[0] === 'm', rate: CV_RATE[u.lv] })), who = [...new Set(u.s.map((l) => l[0]))];
      const res = []; let opts = [], heard = false;
      cleanup = quit;
      app.innerHTML = `<div class="gm-full ls-full v2 cv-full">
        ${hudBar('cv-stop', [['Câu', '', 'cv-n'], ['Đúng', '', 'cv-ok'], ['Độ khó', meter(), 'cv-hard']])}
        ${arena('conv', `${Scene.html('conv', Scene.lit(streak))}${timeBar('cv-clock')}
        <div class="cv-stage" id="cv-stage"><div class="cv-who">${who.map((g) => `<span class="cv-p" data-g="${g}"><b class="zh no-tone">${g === 'm' ? '男' : '女'}</b></span>`).join('')}</div>
          <p class="cv-st" id="cv-st" aria-live="polite"></p><p class="cv-q zh no-tone" id="cv-q"></p></div>
        <div id="cv-out"></div>
        <div class="ls-opts one cv-opts" id="cv-opts"></div>`)}
        <div class="or-acts" id="cv-acts"></div>
      </div>`;
      fitFull(); Scene.at($('#cv-opts'), 0, -60);
      $('#cv-stop').addEventListener('click', finish);
      $('#cv-opts').addEventListener('click', (e) => { const b = e.target.closest('.cv-o'); if (b && answer) answer(+b.dataset.i); });
      const st = (t) => { const el = $('#cv-st'); if (el) el.textContent = t; };
      const light = (g) => $$('.cv-p').forEach((x) => x.classList.toggle('on', x.dataset.g === g));
      const hud = () => { $('#cv-n .gm-val').innerHTML = `<b>${Math.min(n + 1, LEN)}</b><small>/${LEN}</small>`; $('#cv-ok .gm-val').innerHTML = `<b>${right}</b>`; const m = $('#cv-hard i'); if (m) m.style.setProperty('--v', hard().toFixed(3)); };
      const dead = () => {
        answer = null; if (ck) ck.stop(); light('');
        $('#cv-out').innerHTML = '<div class="card or-out bad"><b>Máy chưa đọc được tiếng Trung.</b><p class="note">Hãy bật âm lượng và mở trang này bằng Chrome. Nếu vẫn im, vào Cài đặt của máy, tìm "Chuyển văn bản thành giọng nói", chọn Google và tải giọng tiếng Trung (Đài Loan). Câu này không tính điểm.</p></div>';
        $('#cv-acts').innerHTML = '<button class="btn primary" id="cv-retry">Đọc lại</button>'; $('#cv-retry').addEventListener('click', show); showIn($('#cv-out'));
      };
      const layOpts = (k) => {
        opts = shuffle(Q[k].o.map((o, i) => ({ o, ok: !i })));
        $('#cv-opts').className = 'ls-opts one cv-opts wait';
        $('#cv-opts').innerHTML = opts.map((x, i) => `<button class="ls-opt cv-o" data-i="${i}" style="--len:${x.o[0].length}"><span class="zh no-tone">${esc(x.o[0])}</span></button>`).join('');
        $('#cv-q').textContent = '';
        const bar = $('#cv-clock'); bar.classList.remove('mid', 'low'); $('i', bar).style.transform = ''; Flip.set($('#cv-clock-s'), TIME.conv);
      };
      function ask(k) {
        const q = Q[k]; let done = false;
        const open = () => { $('#cv-opts').classList.remove('wait'); answer = give; $('#cv-q').textContent = q.q ? q.q[0] : '請選出最合適的回答。'; };
        const go = () => { light(''); st('Chọn đáp án'); if (!done) ck = clock('cv-clock', TIME.conv, () => give(-1)); };
        light(''); st('Câu hỏi');
        open();
        if (q.q) Cast.run([{ t: q.q[0], man: false, rate: 0.95 }], { end: go, dead }); else go();
        function give(i) {
          if (done) return; done = true; answer = null; if (ck) ck.stop(); Cast.stop(); light('');
          const x = i >= 0 ? opts[i] : null, ok = !!(x && x.ok);
          $$('.cv-o').forEach((b, j) => b.classList.add(opts[j].ok ? 'hit' : j === i ? 'wrong' : 'off'));
          $('#cv-opts').classList.add('done'); sfx(ok ? 'ok' : 'bad');
          note('conv', u.id + ':' + k, ok); saveG();
          res.push({ q, x, ok }); ans.push([CV_HARD[u.lv], ok ? 1 : 0]); n++;
          if (ok) { right++; streak++; } else streak = 0;
          // đúng thì bài sau luôn khó hơn, sai thì luôn dễ lại
          const est = cvEst(ans)[0], was = aim; aim = Math.max(320, Math.min(640, ok ? Math.max(aim + 12, est) : Math.min(aim - 12, est)));
          Scene.light(streak); hud0();
          $('#cv-stage').classList.add(ok ? 'ok' : 'bad');
          st(`${ok ? 'Đúng' : i < 0 ? 'Hết giờ' : 'Chưa đúng'}${n < LEN && aim !== was ? (aim > was ? ', bài sau khó hơn' : ', bài sau dễ hơn') : ''}`);
          deskPush(q.o[0][0], q.o[0][2], ok);
          if (k + 1 < Q.length) tmr = setTimeout(() => { $('#cv-stage').classList.remove('ok', 'bad'); layOpts(k + 1); hud(); tmr = setTimeout(ask, 700, k + 1); }, 1900);
          else reveal();
        }
      }
      // giữ số câu vừa làm trên thanh số liệu, chỉ đổi số đúng và độ khó
      const hud0 = () => { $('#cv-ok .gm-val').innerHTML = `<b>${right}</b>`; $('#cv-hard i').style.setProperty('--v', hard().toFixed(3)); };
      const lineHtml = (l, i) => `<div class="cv-l"><b class="cv-g zh no-tone ${l[0]}">${l[0] === 'm' ? '男' : '女'}</b><div><div class="zh cv-z">${esc(l[1])}</div><div class="py-line">${esc(l[2])}</div><div class="note">${esc(l[3])}</div></div><button class="say" data-cv="${i}" aria-label="Nghe câu này">${ic('vol')}</button></div>`;
      const ansHtml = ({ q, x, ok }) => `<div class="cv-a ${ok ? 'ok' : 'bad'}">${q.q ? `<div class="zh cv-z">${esc(q.q[0])}</div><div class="note">${esc(q.q[2])}</div>` : ''}
        <div class="cv-k"><span class="zh">${esc(q.o[0][0])}</span> <span class="py-line">${esc(q.o[0][1])}</span></div><div class="note">${esc(q.o[0][2])}</div>
        ${ok ? '' : `<div class="note">${x ? `Bạn chọn <span class="zh no-tone">${esc(x.o[0])}</span>: ${esc(x.o[2])}` : 'Bạn chưa kịp chọn.'}</div>`}<p class="cv-why">${esc(q.why)}</p></div>`;
      function reveal() {
        const all = res.every((r) => r.ok), more = n < LEN;
        S[u.id] = [today(), all ? 1 : 0]; saveG();
        if (!all) wrong.push({ u, res });
        $('.cv-full').classList.add('told');
        $('#cv-out').innerHTML = `<div class="card or-out cv-card ${all ? 'ok' : 'bad'}">${lvTag(u.lv)}<div class="cv-as">${res.map(ansHtml).join('')}</div><div class="cv-t"><h3 class="gm-side-h">Lời thoại</h3>${u.s.map(lineHtml).join('')}</div></div>`;
        $('#cv-acts').innerHTML = `<button class="btn" id="cv-say">Nghe lại</button>${endBtn('cv-next', true, more)}`;
        $('#cv-next').addEventListener('click', () => { quitCast(); nextUnit(); });
        const stay = nxStop; // đang đọc hoặc nghe lại thì không tự sang câu
        const card = $('.cv-card'), play = (ls, base) => { stay(); Cast.run(ls, { at: (i) => { $$('.cv-l', card).forEach((x, j) => x.classList.toggle('on', j === base + i)); }, end: () => $$('.cv-l', card).forEach((x) => x.classList.remove('on')) }); };
        $('#cv-say').addEventListener('click', () => play(talk, 0));
        card.addEventListener('click', (e) => { stay(); const b = e.target.closest('[data-cv]'); if (b) play([talk[+b.dataset.cv]], +b.dataset.cv); });
        ['wheel', 'touchmove', 'pointerdown'].forEach((ev) => card.addEventListener(ev, stay, { passive: true }));
        const box = card.closest('.ga-in'); if (box) box.scrollTop = 0;
        autoNext('#cv-next', all);   // có lời thoại để đọc nên giữ 5 giây
      }
      const quitCast = () => { nxStop(); Cast.stop(); };

      // vào bài: số câu, lời dẫn, bài nghe, rồi tới câu hỏi
      layOpts(0); hud();
      const word = u.k === 'p' ? (u.t === '一段話' ? '段話' : `段${(u.t || '話').replace('說明會', '說明')}`) : u.s.length > 1 ? '段對話' : '句話', num = Q.length > 1 ? `第${from}題到第${from + Q.length - 1}題` : `第${from}題`;
      const lead = Q.length > 1 ? `${num}。請聽這${word}，然後回答${['', '', '兩', '三'][Q.length]}個問題。` : u.k === 'p' ? `${num}。請聽這${word}。` : `${num}。`;
      const about = u.k === 'p' ? CV_KIND[u.t] || 'Đoạn nói' : u.k === 'r' ? 'Chọn câu đáp hợp nhất' : 'Hội thoại';
      st(`${about}${Q.length > 1 ? `, ${Q.length} câu hỏi` : ''}`);
      tmr = setTimeout(() => {
        if (heard) return; heard = true;
        Cast.run([{ t: lead, man: false, rate: 1 }].concat(talk), {
          at: (i) => { if (!i) return; if (i === 1) st('Nghe kỹ, chỉ đọc một lần'); light(u.s[i - 1][0]); },
          end: () => { light(''); st(''); tmr = setTimeout(ask, 500, 0); }, dead
        });
      }, 500);
    }

    function finish() {
      if (ended) return; ended = true;
      quit(); nxStop(); lastSong = null; Music.stop();
      const enough = n >= CV_MIN, [s, sd] = cvEst(ans), row = cvRow(s), up = CV_CUT.find((c) => c[0] > s), prev = G.conv.best.all || 0, rec = enough && s > prev;
      if (enough) { G.conv.last = { s, t: Date.now(), n, r: right }; if (rec) G.conv.best.all = s; scoreRun('conv', 'all', s); }
      saveG();
      const err = Math.max(10, Math.round(sd / 5) * 5);
      resultScreen({
        zh: '播', c: 1, big: enough ? String(s) : `${right}/${n}`, win: rec && prev > 0,
        sub: enough ? `<b class="cv-rank">${row ? `TOCFL ${row[1]} <span class="zh no-tone">${row[2]}</span>` : 'Chưa tới A1'}</b><br>Điểm nghe ước tính trên thang 700, sai số khoảng ±${err}`
          : `Cần trả lời ít nhất ${CV_MIN} câu để tính điểm TOCFL.`,
        extra: enough ? `${cvScale(s)}<p class="note cv-foot">Đúng ${right}/${n} câu. ${up ? `Còn ${up[0] - s} điểm nữa là tới ${up[1]}.` : 'Bạn đã ở cấp cao nhất.'} ${rec ? (prev ? `Cao hơn lần tốt nhất trước (${prev}).` : '') : `Cao nhất: ${prev}.`} Đây là điểm máy ước từ trò chơi, không phải điểm thi thật.</p>` : '',
        again: () => playConv(LEN), home: '#/conv', homeLabel: 'Đổi độ dài',
        listTitle: 'Bài cần nghe lại', listNote: wrong.length ? 'Ván sau sẽ gặp lại các bài này khi hợp độ khó.' : 'Không sai bài nào.',
        list: n ? wrong.map(({ u: w, res }) => `<div class="exr"><div class="exr-t"><div class="note">${lvTag(w.lv)}</div>${w.s.map((l) => `<div class="zh exr-zh no-tone">${l[0] === 'm' ? '男' : '女'}：${esc(l[1])}</div>`).join('')}${res.filter((r) => !r.ok).map((r) => `<div class="cv-k"><span class="zh no-tone">${r.q.q ? esc(r.q.q[0]) + ' ' : ''}<b>${esc(r.q.o[0][0])}</b></span></div><div class="note">${esc(r.q.o[0][2])}</div>`).join('')}</div>${sayBtn(w.s.map((l) => l[1]).join(''))}</div>`).join('') || ' ' : ''
      });
    }
    nextUnit();
  }

  /* =====================================================================
     溫 Ôn câu sai (2.21.0; người dùng 2026-12-23 "Sổ lỗi chung cho mọi trò": câu sai ở trò nào cũng được gom lại, mỗi ngày có một ván ôn ngắn)
     Lấy câu tới hạn trong G.note (xem note()), xen kẽ các trò, mỗi câu hỏi lại đúng kiểu của trò gốc nhưng cùng một màn.
     Không có mạng: sai thì cuối ván hỏi lại tới khi đúng, và mai gặp lại. Đúng ngay thì nghỉ 3 ngày, rồi 7 ngày, rồi ra khỏi sổ.
     ===================================================================== */
  const AG_NAME = Object.assign({}, VS_GAMES, { rad: 'Học bộ thủ', talk: 'Giao tiếp', conv: 'Nghe hội thoại', exl: 'Kỳ thi, phần Nghe', exr: 'Kỳ thi, phần Đọc' });
  const agCut = (id) => { const i = id.indexOf(':'); return [id.slice(0, i), id.slice(i + 1)]; };
  const agWord = (hz) => DATA.tones.find((w) => w.hz === hz);
  const agTones = (w) => w.hz.split('').map((ch, i) => `<span class="t${w.tn[i]}">${esc(ch)}</span>`).join('');
  const agRow = (zh, py, vi, say) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${zh}</div>${py ? `<div class="py-line">${esc(py)}</div>` : ''}<div class="note">${vi}</div></div>${say ? sayBtn(say) : ''}</div>`;
  const agPick = (list, a, n = 3) => { const out = []; for (const x of list) { if (out.length >= n) break; if (x !== a && !out.includes(x)) out.push(x); } return out; };
  /* Mỗi trò một cách dựng câu từ khóa trong sổ. Trả về null khi câu không còn trong dữ liệu.
     { lv, sec, head: đề, opts: [[html, đúng?]], cls: lớp của khung ô, out: giải thích, row: dòng trong danh sách, say: đọc sau khi trả lời,
       hist: [chữ, nghĩa] cho cột "Câu vừa làm", play(xong): đọc đề trước khi tính giờ, order: câu xếp gạch } */
  const zhOpt = (z, py) => `<span class="zh no-tone" style="--len:${z.length}">${esc(z)}</span>${py ? `<span class="ls-py py-line">${esc(py)}</span>` : ''}`;
  const AGQ = {
    tones(k) {
      const w = agWord(k); if (!w) return null;
      const alt = new Set(); [...w.tn].forEach((t, i) => [1, 2, 3, 4].forEach((x) => { if (String(x) !== t) alt.add(w.tn.slice(0, i) + x + w.tn.slice(i + 1)); }));
      const row = agRow(agTones(w), w.py, esc(w.vi), w.hz);
      return { lv: w.lv, sec: TIME.again.tones, head: `<p class="fl-zh zh no-tone">${esc(w.hz)}</p><p class="note">${esc(w.vi)}</p>`, ask: 'Chọn thanh điệu',
        opts: [[w.tn, 1]].concat(shuffle([...alt]).slice(0, 3).map((t) => [t, 0])).map(([t, ok]) => [`<span class="ag-tn" role="img" aria-label="thanh ${[...t].join(', ')}">${[...t].map((x) => tmark(+x)).join('')}</span>`, ok]), out: row, row, say: w.hz, hist: [w.hz, w.vi] };
    },
    listen(k) {
      const w = agWord(k); if (!w) return null;
      const row = agRow(agTones(w), w.py, esc(w.vi), w.hz);
      return { lv: w.lv, sec: TIME.listen(w.lv, 'hz'), ask: 'Nghe rồi chọn chữ', play: (end) => speak(w.hz, 0, end), opts: lsOpts(w, lsPool(w.lv)).map((o) => [zhOpt(o.hz), o === w]), out: row, row, say: w.hz, hist: [w.hz, w.vi] };
    },
    pairs(k) {   // nghe rồi chọn nghĩa, ba nghĩa nhiễu là của các từ đọc gần giống
      const w = agWord(k); if (!w || !w.vi) return null;
      const near = lsOpts(w, lsPool(w.lv).filter((x) => x === w || (x.vi && x.vi.length <= 32 && !prSame(x, w)))), row = agRow(agTones(w), w.py, esc(w.vi), w.hz);
      const opts = near.filter((x, i) => near.findIndex((y) => y.vi === x.vi) === i).map((x) => [esc(x.vi), x === w]);
      return { lv: w.lv, sec: TIME.again.pairs, ask: 'Nghe rồi chọn nghĩa', play: (end) => speak(w.hz, 0, end), cls: 'txt', opts, out: row, row, say: w.hz, hist: [w.hz, w.vi] };
    },
    measure(k) {
      const L = DATA.drill.liang, n = L.nouns.find((x) => (x.k || x.hz) === k); if (!n) return null;
      const cl = (m) => L.cls.find((c) => c.m === m) || { py: '', vi: '' }, a = shuffle(n.a)[0];
      const bad = shuffle(L.cls.filter((c) => c.m !== '個' && !n.ok.includes(c.m) && c.lv <= n.lv + 1)).slice(0, 3).map((c) => c.m);
      const row = agRow(`一${esc(a)}${esc(n.hz)}`, `${yi(cl(a).py)} ${cl(a).py} ${n.py}`, `${esc(n.vi)} · ${esc(a)}: ${esc(cl(a).vi)}`, '一' + a + n.hz);
      return { lv: n.lv, sec: TIME.again.measure, head: `<p class="fl-zh zh no-tone">一<span class="fl-gap"></span>${esc(n.hz)}</p><p class="note">${esc(n.vi)}</p>`, ask: 'Chọn lượng từ', gap: a,
        opts: [[a, 1]].concat(bad.map((m) => [m, 0])).map(([m, ok]) => [zhOpt(m, cl(m).py), ok]), out: row, row, say: '一' + a + n.hz, hist: ['一' + a + n.hz, n.vi] };
    },
    fill(k) {
      let q;
      if (k.startsWith('p:')) { const i = k.lastIndexOf(':'), p = (DATA.drill.fpass || []).find((x) => x.id === k.slice(2, i)); q = p && fillPass(p)[+k.slice(i + 1)]; } else q = (DATA.drill.fill || []).find((x) => x.zh + '|' + x.a === k);
      if (!q) return null;
      const line = fillLine(q, (p) => p, true), vi = q.p ? q.p.t : q.vi;
      return { lv: q.lv, sec: TIME.fill('', q), pass: !!q.p, ask: q.p ? `${q.p.t} · chỗ ${q.i + 1}` : 'Điền chỗ trống', gap: fillParts(q),
        head: `<p class="${q.p ? 'fl-ps' : 'fl-zh'} zh no-tone">${q.p ? fillPassHtml(q) : fillSent(q, (p, i) => `<span class="fl-gap" data-i="${i}"></span>`)}</p>`,
        opts: [[zhOpt(q.a), 1]].concat(q.d.map((x) => [zhOpt(x), 0])), out: `${q.p ? '' : `<p class="note">${esc(q.vi)}</p>`}${fillUse(q, q.g && DATA.drill.gt[q.g] ? DATA.drill.gt[q.g].t : q.t || '', q.a)}`,
        row: agRow(fillLine(q, (p) => `<b>${esc(p)}</b>`), '', esc(vi), line), say: line, hist: [line, vi] };
    },
    chain(k) {
      const w = agWord(k); if (!w || w.hz.length !== 2) return null;
      const i = Math.random() < .5 ? 0 : 1, a = w.hz[i], other = w.hz[1 - i], real = (DATA.chain || {}).real || {}, isWord = (x) => (real[x] || '').includes(other) || (real[other] || '').includes(x);
      const chars = shuffle(DATA.tones.filter((x) => x.lv <= Math.max(2, w.lv) && x.lv >= w.lv - 1 && x.hz.length === 2)).map((x) => x.hz[i]).filter((c) => c !== other && !CH_STOP.has(c) && !isWord(c));
      const row = agRow(agTones(w), w.py, esc(w.vi), w.hz), gap = '<span class="fl-gap"></span>';
      return { lv: w.lv, sec: TIME.again.chain, head: `<p class="fl-zh zh no-tone">${i ? esc(other) + gap : gap + esc(other)}</p><p class="note">${esc(w.vi)}</p>`, ask: 'Ghép thành từ', gap: a, opts: [[zhOpt(a), 1]].concat(agPick(chars, a).map((c) => [zhOpt(c), 0])), out: row, row, say: w.hz, hist: [w.hz, w.vi] };
    },
    parts(k) {
      const q = DATA.bj.find((c) => c.hz === k); if (!q) return null;
      const same = (c) => c.parts.slice().sort().join('') === q.parts.slice().sort().join(''), near = (c) => (c.parts.some((p) => q.parts.includes(p)) ? 0 : 1);
      const bad = shuffle(DATA.bj.filter((c) => c.hz !== k && !same(c) && c.lv <= Math.max(2, q.lv))).sort((a, b) => near(a) - near(b)).slice(0, 3);
      return { lv: q.lv, sec: TIME.again.parts, head: `<p class="fl-zh zh no-tone">${q.parts.map(esc).join(' <small>+</small> ')}</p><p class="note">${esc(q.vi)}</p>`, ask: 'Ghép thành chữ nào?', opts: [q].concat(bad).map((c) => [zhOpt(c.hz), c === q]),
        out: `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(q.hz)}</div><div class="py-line">${esc(q.py)}</div></div>${sayBtn(q.hz)}</div>${explain(q)}`, row: charRow(q), say: q.hz, hist: [q.hz, q.vi] };
    },
    nums(k, x) {
      if (!x || !x.a || !NUM_ZH[x.k]) return null;
      const row = agRow(esc(x.zh), '', '= ' + esc(x.a), accent(x.zh));
      return { sec: TIME.nums(x.lv, x.k), ask: 'Nghe rồi chọn: ' + NUM_KIND[x.k], play: (end) => speak(accent(x.zh), x.rate, end), cls: x.d.concat(x.a).some((o) => o.length > 12) ? 'one' : '',
        opts: [[x.a, 1]].concat(x.d.map((o) => [o, 0])).map(([o, ok]) => [`<span class="nm-v${o.length > 7 ? ' long' : ''}">${esc(o)}</span>`, ok]), out: row, row, say: accent(x.zh), hist: [x.a, NUM_KIND[x.k]] };
    },
    opp(k) {
      const t = k[0], pr = k.slice(1).split('|'), Wd = DATA.drill.fan.w, w = shuffle(pr)[0];
      if (!Wd[pr[0]] || !Wd[pr[1]] || !DATA.drill.fan.pairs.some((p) => p.k === t && p.a === pr[0] && p.b === pr[1])) return null;
      const W0 = Wd[w], { a, opts } = oppAsk(w, t, W0.lv), sym = t === 't' ? '↔' : '≈', row = agRow(`${esc(w)} ${sym} ${esc(a)}`, `${W0.py} · ${Wd[a].py}`, `${esc(W0.vi)} · ${esc(Wd[a].vi)}`, w + '，' + a);
      return { lv: W0.lv, sec: TIME.opp(W0.lv, 'mix'), head: `<p class="fl-zh zh no-tone">${esc(w)}</p><p class="note">${esc(W0.vi)}</p>`, ask: 'Tìm từ ' + OPP_KIND[t].toLowerCase(), opts: opts.map((o) => [zhOpt(o, Wd[o].py), o === a]), out: row, row, say: w + '，' + a, hist: [`${w} ${sym} ${a}`, W0.vi] };
    },
    order(k) {
      const s = DATA.sents.find((x) => x.zh === k); if (!s) return null;
      const row = agRow(esc(s.zh), s.tiles.map((t) => t[1]).filter(Boolean).join(' '), esc(s.t), s.zh);
      return { lv: s.lv, sec: TIME.order(s.lv, s.tiles.length), order: s, head: `<p class="or-vi">${esc(s.vi)}</p>`, ask: 'Xếp thành câu', out: row, row, say: s.zh, hist: [s.zh, s.vi] };
    },
    talk(k) {
      const [id, i] = k.split(':'), sc = DATA.talk.sits.find((x) => x.id === id), tu = sc && sc.turns[+i]; if (!tu) return null;
      const npc = shuffle(tu.n)[0], good = shuffle(tu.o)[0], row = agRow(esc(good[0]), good[1], esc(good[2]), good[0]);
      return { lv: sc.lv, sec: TIME.taipei(sc.lv), head: `<p class="note">${esc(sc.vi)}, <span class="zh no-tone">${esc(sc.who)}</span> nói:</p><p class="fl-ps zh no-tone">${esc(npc[0])}</p>`, ask: 'Chọn câu đáp hợp nhất', cls: 'one cv-opts',
        opts: [[zhOpt(good[0]), 1]].concat(shuffle(tu.x).slice(0, 2).map((x) => [zhOpt(x[0]), 0, x[3]])), out: `${row}<p class="note">${esc(npc[2])}</p><p class="note">${esc(tu.tip)}</p>`, row, say: good[0], hist: [good[0], good[2]] };
    },
    conv(k) {
      const i = k.lastIndexOf(':'), u = (DATA.conv || []).find((x) => x.id === k.slice(0, i)), q = u && u.q[+k.slice(i + 1)]; if (!q) return null;
      const a = q.o[0], lines = u.s.map((l) => ({ t: l[1], man: l[0] === 'm', rate: 0.9 })).concat(q.q ? { t: q.q[0], man: false, rate: 0.95 } : []);
      return { lv: u.lv, sec: TIME.again.conv, ask: 'Nghe rồi chọn đáp án', cls: 'one cv-opts', play: (end) => Cast.run(lines, { end, dead: () => { const el = $('.ag-ask'); if (el) el.innerHTML = `Máy chưa đọc được, hãy đọc lời thoại: <span class="zh no-tone">${u.s.map((l) => esc(l[1])).join('<br>')}</span>`; if (end) end(); } }), head: q.q ? `<p class="fl-ps zh no-tone">${esc(q.q[0])}</p>` : '',
        opts: q.o.map((o, j) => [zhOpt(o[0]), !j]), out: `${agRow(esc(a[0]), a[1], esc(a[2]), a[0])}<p class="note">${esc(q.why)}</p><div class="cv-t">${u.s.map((l) => agRow(`${l[0] === 'm' ? '男' : '女'}：${esc(l[1])}`, l[2], esc(l[3]), l[1])).join('')}</div>`,
        row: agRow(`${q.q ? esc(q.q[0]) + ' ' : ''}<b>${esc(a[0])}</b>`, '', esc(a[2]), a[0]), say: a[0], hist: [a[0], a[2]] };
    },
    exl: (k) => EX.again(k), exr: (k) => EX.again(k),   // câu đề thi tự soạn
    rad(k) {
      const n = +k, R = DATA.bjRad[n]; if (!R) return null;
      const m = radMain(n);
      return { sec: TIME.rad('zh'), head: `<p class="fl-zh zh no-tone">${esc(m)}</p>${radAlt(n) ? `<p class="note">Dạng bộ phận: <span class="zh no-tone">${esc(radAlt(n))}</span></p>` : ''}`, ask: 'Chọn nghĩa của bộ thủ', cls: 'txt', opts: radOpts(n).map((x) => [esc(radMean(DATA.bjRad[x])), x === n]), out: radCard(n), row: agRow(esc(m), '', `Bộ ${n} · ${esc(radMean(R))}`), say: /[\u4e00-\u9fff]/.test(m) ? m : '', hist: [m, radMean(R)] };
    }
  };
  // câu còn trong sổ; máy không có giọng đọc thì để dành các câu nghe
  const agOpen = () => Object.keys(G.note).filter((id) => { const g = agCut(id)[0]; return G.note[id][0] < NOTE_OUT && AGQ[g] && (window.speechSynthesis || !/^(listen|nums|conv|exl)$/.test(g)); });
  const agDue = () => agOpen().filter((id) => G.note[id][1] <= today());
  const agSize = () => (+G.again.n === 20 ? 20 : 10);
  const agDone = () => G.again.d === today();
  const agBadge = () => (agDone() ? 'Xong' : agDue().length ? `${Math.min(agSize(), agDue().length)} câu` : '');
  const agDesc = () => { const n = agDue().length; return agDone() ? 'Hôm nay bạn đã ôn xong' : n ? `Hôm nay có ${Math.min(agSize(), n)} câu từng sai cần gặp lại` : 'Câu sai ở mọi trò tự vào đây để ôn lại'; };
  // mở web lần đầu trong ngày mà có câu cần ôn: sảnh đưa trò này ra trước, một lần
  let agTold = false;
  const agFirst = () => { if (DY && DY.open()) return 'day'; if (!agTold && !agDone() && agDue().length) { agTold = true; return 'again'; } agTold = true; return G.last || 'tones'; };
  // lần đầu có sổ: đưa câu đang sai ở từng trò (đã nhớ từ các bản trước) vào sổ
  function noteSeed() {
    if (G.noteOn) return;
    G.noteOn = 1;
    const put = (id, day, x) => { if (!G.note[id]) G.note[id] = [0, today(), day * 86400].concat(x || []); };
    Object.entries(G.seen || {}).forEach(([g, S]) => { if (AGQ[g] && g !== 'nums') Object.entries(S).forEach(([k, r]) => { if (r && !r[1]) put(`${g}:${k}${g === 'conv' || (g === 'fill' && k.startsWith('p:')) ? ':0' : ''}`, r[0]); }); });
    (G.nums.redo || []).forEach((q) => { if (q && q.a) put('nums:' + q.k + q.lv + '|' + q.a, today(), q); });
    Object.entries((G.rad || {}).k || {}).forEach(([n, r]) => { if (r && !r[0]) put('rad:' + n, today()); });
    ls.set(GKEY, JSON.stringify(G));
  }
  // tải phần dữ liệu mà các câu này cần; phần nào lỗi mạng thì trả về tên trò để bỏ qua, câu vẫn ở trong sổ
  function agLoad(ids) {
    const gs = new Set(ids.map((id) => agCut(id)[0])), lost = new Set(), get = (p, ...g) => p.catch(() => g.forEach((x) => lost.add(x)));
    const far = ids.some((id) => { const [g, k] = agCut(id); return /^(tones|listen|pairs|chain)$/.test(g) && !agWord(k); });
    return Promise.all([gs.has('fill') && get(flLoad(), 'fill'), gs.has('conv') && get(cvLoad(), 'conv'), (gs.has('exl') || gs.has('exr')) && get(EX.load(), 'exl', 'exr'), gs.has('chain') && get(chLoad(), 'chain'), far && get(needLv(5), 'tones', 'listen', 'pairs', 'chain')]).then(() => lost);
  }
  // câu tới hạn, xen kẽ các trò; bài nghe hội thoại dài nên mỗi ván nhiều nhất hai
  function agDeal(n) {
    const by = {}; shuffle(agDue()).sort((a, b) => G.note[a][1] - G.note[b][1]).forEach((id) => { const g = agCut(id)[0]; (by[g] = by[g] || []).push(id); });
    if (by.conv) by.conv = by.conv.slice(0, 2);
    const out = [], lists = shuffle(Object.values(by));
    while (out.length < n && lists.some((l) => l.length)) lists.forEach((l) => { if (l.length && out.length < n) out.push(l.shift()); });
    return out;
  }
  // kết quả lần hỏi đầu trong ván: đổi lịch trong sổ và sổ "câu đã gặp" của trò gốc
  function agMark(id, ok) {
    const [g, k] = agCut(id), d = today(), part = g === 'conv' || (g === 'fill' && k.startsWith('p:')), base = part ? k.slice(0, k.lastIndexOf(':')) : k;
    note(g, k, ok, null, d + 1);
    if (g === 'rad' || g === 'exl' || g === 'exr') { saveG(); return; }   // hai kho này không có sổ câu đã gặp
    if (!ok || !part || !agOpen().some((x) => x.startsWith(`${g}:${base}:`))) seenOf(g)[base] = [d, ok ? 1 : 0];
    if (g === 'nums' && ok) G.nums.redo = (G.nums.redo || []).filter((q) => q.k + q.lv + '|' + q.a !== k);
    if (g === 'parts') markK(k, ok);
    saveG();
  }
  function viewAgain() {
    const open = agOpen(), due = agDue(), per = {}; open.forEach((id) => { const g = agCut(id)[0]; per[g] = (per[g] || 0) + 1; });
    const soon = open.length && !due.length ? Math.min(...open.map((id) => G.note[id][1])) - today() : 0;
    startScreen({
      zh: '溫', c: 2, title: 'Ôn câu sai', desc: due.length ? 'Câu sai ở mọi trò tự vào sổ này. Mỗi ngày ôn một ván ngắn.' : open.length ? `Hôm nay không còn câu nào tới hạn. Câu gần nhất gặp lại sau ${soon} ngày.` : 'Sổ đang trống. Chơi vài ván ở trò bất kỳ, câu nào sai sẽ tự vào đây.',
      opts: due.length ? [{ id: 'n', label: 'Độ dài', items: [[10, '10 câu'], [20, '20 câu']], cur: agSize(), set: (v) => { G.again.n = +v; } }] : [],
      best: open.length ? `Trong sổ <b>${open.length}</b> câu, tới hạn hôm nay <b>${due.length}</b>` : '',
      time: due.length ? () => 'Mỗi câu có giờ riêng như ở trò gốc' : null,
      note: 'Câu trả lời đúng ngay thì 3 ngày sau mới hỏi lại, rồi 7 ngày, đúng thêm lần nữa thì ra khỏi sổ. Câu trả lời sai được hỏi lại ở cuối ván cho tới khi đúng, và ngày mai gặp lại. Ván này không tính điểm xếp hạng. Riêng truyện ở phố Nguyệt Hà tự ôn câu sai ngay trong truyện.',
      go: () => playAgain(agSize())
    });
    const go = $('#gm-go'); if (!due.length) go.disabled = true;
    if (!open.length) return;
    const names = Object.entries(per).sort((a, b) => b[1] - a[1]).map(([g, n]) => `${esc(AG_NAME[g])} ${n}`).join(' · ');
    $('.gm-best').insertAdjacentHTML('afterend', `<details class="gm-how" id="ag-book"><summary>Xem sổ</summary><p class="note">${names}</p><div class="gm-review" id="ag-list"><p class="note">Đang tải…</p></div></details>`);
    $('#ag-book').addEventListener('toggle', () => {
      const ids = open.sort((a, b) => G.note[b][2] - G.note[a][2]).slice(0, 60);
      agLoad(ids).then(() => { const el = $('#ag-list'); if (el) el.innerHTML = ids.map((id) => { const [g, k] = agCut(id), q = AGQ[g](k, G.note[id][3]); return q ? q.row : ''; }).join('') + (open.length > ids.length ? `<p class="note">Đang hiện ${ids.length} câu sai gần nhất.</p>` : ''); });
    }, { once: true });
  }
  function playAgain(N) {
    const deal = agDeal(N);
    const here = hold();
    agLoad(deal).then((lost) => {
      if (!here()) return;
      const list = deal.filter((id) => {
        const [g, k] = agCut(id); if (lost.has(g)) return false;
        if (AGQ[g](k, G.note[id][3])) return true;
        G.note[id] = [NOTE_OUT, 0, nowS()]; return false;   // câu đã bị sửa hoặc bỏ khỏi trò gốc
      });
      saveG();
      if (list.length) { runAgain(list); return; }
      if (!lost.size) { viewAgain(); return; }
      app.innerHTML = '<div class="card"><p><b>⚠ LỖI:</b> Chưa Tải Được Câu Ôn.</p><p class="note">ℹ: Kiểm tra mạng rồi mở lại trò. Các câu vẫn còn trong sổ.</p><p><a href="#/">Về trang trò chơi</a></p></div>';
    });
  }
  function runAgain(list) {
    const queue = list.slice(), first = {}, rows = {}; let n = 0, solved = 0, ck = null, ended = false;
    const right = () => Object.values(first).filter(Boolean).length;
    music('conv');
    const quit = () => { if (ck) ck.stop(); Cast.stop(); nxStop(); cleanup = null; };
    function show() {
      const id = queue.shift(), [g, k] = agCut(id), q = AGQ[g](k, G.note[id][3]), again = id in first, opts = q.opts ? shuffle(q.opts) : null, s = q.order;
      rows[id] = q.row; n++; cleanup = quit;
      let done = false, ready = !q.play, ans = [], bag = [];
      app.innerHTML = `<div class="gm-full ls-full v2 ag-full">
        ${hudBar('ag-stop', [['Xong', `<b>${solved}</b><small>/${list.length}</small>`], ['Đúng ngay', `<b>${right()}</b>`], ['Hỏi lại', `<b>${queue.filter((x) => x in first).length + (again ? 1 : 0)}</b>`]])}
        ${arena('again', `${Scene.html('again', Scene.lit(solved / list.length * 6))}${timeBar('ag-clock')}
        <div class="card or-q fl-q ag-q${q.pass ? ' fl-pq' : ''}"><p class="ag-from">${q.lv ? lvTag(q.lv) : ''}<span>${esc(AG_NAME[g])}</span>${again ? '<b>Hỏi lại</b>' : ''}</p>
          ${q.play ? `<button class="ag-ear" id="ag-say" aria-label="Nghe lại">${ic('vol')}</button>` : ''}${q.head || ''}<p class="note ag-ask">${esc(q.ask)}</p></div>
        ${s ? '<div class="or-well" id="ag-well"></div>' : ''}<div id="ag-out"></div>
        ${s ? '<div class="or-bag" id="ag-bag"></div>' : `<div class="ls-opts ag-opts ${q.cls || ''}" id="ag-opts">${opts.map(([h], i) => `<button class="ls-opt ag-o" data-i="${i}">${h}</button>`).join('')}</div>`}`)}
        <div class="or-acts" id="ag-acts">${s ? '<button class="btn" id="or-clear">Xóa hết</button><button class="btn primary" id="ag-check" disabled>Kiểm tra</button>' : ''}</div>
      </div>`;
      fitFull(); if (s) Scene.at($('#ag-well')); else Scene.at($('#ag-opts'), 0, -60);
      const gap = $('.ag-q .fl-ps .fl-gap'); if (gap) showIn(gap);
      $('#ag-stop').addEventListener('click', finish);
      const start = () => { if (done || ck && ck.id === id) return; ready = true; ck = clock('ag-clock', q.sec, () => answer(false, null)); ck.id = id; };
      const ear = $('#ag-say'); if (ear) ear.addEventListener('click', () => { if (ready) q.play(); });
      ck = null;
      sayNo(n, () => { if (!$('#ag-clock') || done) return; if (q.play) q.play(start); else start(); });
      if (s) {
        bag = shuffle(s.tiles.map((t, i) => ({ i, zh: t[0], py: i ? t[1] : t[1].charAt(0).toLowerCase() + t[1].slice(1) })));
        const tile = (t) => `<button class="or-tile ${t.py ? 'c' + (t.i % 4) : 'pu'}" data-i="${t.i}"><span class="zh">${esc(t.zh)}</span>${t.py ? `<span class="py-line">${esc(t.py)}</span>` : ''}</button>`;
        const draw = () => { $('#ag-well').innerHTML = ans.map(tile).join('') || '<span class="or-hint">Bấm mảnh bên dưới theo thứ tự câu.</span>'; $('#ag-bag').innerHTML = bag.map(tile).join(''); $('#ag-check').disabled = bag.length > 0; };
        const move = (from, to) => (e) => { const b = e.target.closest('.or-tile'); if (!b || done) return; const a = from(), i = a.findIndex((t) => t.i === +b.dataset.i); to().push(a.splice(i, 1)[0]); sfx('tap'); draw(); };
        draw();
        $('#ag-bag').addEventListener('click', move(() => bag, () => ans)); $('#ag-well').addEventListener('click', move(() => ans, () => bag));
        $('#or-clear').addEventListener('click', () => { if (!done) { bag = bag.concat(ans); ans = []; draw(); } });
        $('#ag-check').addEventListener('click', () => { const got = ans.map((t) => t.zh).join(''); answer(got === s.tiles.map((t) => t[0]).join('') || (s.alt || []).includes(got), []); });
      } else $('#ag-opts').addEventListener('click', (e) => { const b = e.target.closest('.ag-o'); if (b && ready) answer(!!opts[+b.dataset.i][1], b); });
      // b: ô đã chọn, [] = câu xếp gạch, null = hết giờ
      function answer(ok, b) {
        if (done) return; done = true; if (ck) ck.stop(); if (q.play) Cast.stop();
        if (!(id in first)) { first[id] = ok; agMark(id, ok); }
        if (ok) solved++; else queue.push(id);
        if (opts) { $$('.ag-o').forEach((x, i) => x.classList.add(opts[i][1] ? 'hit' : x === b ? 'wrong' : 'off')); $('#ag-opts').classList.add('done'); } else { $('#ag-well').classList.add(ok ? 'right' : 'wrong'); $('#ag-bag').remove(); }
        if (q.gap) $$('.ag-q .fl-gap').forEach((x, i) => { x.textContent = [].concat(q.gap)[i] || ''; x.classList.add(ok ? 'ok' : 'bad'); });
        sfx(ok ? 'ok' : 'bad'); Scene.light(solved / list.length * 6); deskPush(q.hist[0], q.hist[1], ok);
        const why = b && b.dataset && opts[+b.dataset.i][2];
        $('#ag-out').innerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Đúng rồi!' : b ? 'Chưa đúng.' : 'Hết giờ.'}</b>${!ok && why ? ' ' + esc(why) : ''}${q.out}</div>`;
        $('.ag-full').classList.add('ag-told');
        const more = queue.length > 0;
        $('#ag-acts').innerHTML = endBtn('ag-next', true, more);
        $('#ag-next').addEventListener('click', () => { if (more) show(); else finish(); });
        showIn($('#ag-out')); sayAns(q.say); if (ok || !retap('#ag-next', '#ag-opts .hit')) autoNext('#ag-next', ok);   // câu từng sai nên giữ 5 giây; sai thì đứng lại cho đọc
      }
    }
    function finish() {
      if (ended) return; ended = true; quit(); lastSong = null; Music.stop();
      const all = solved === list.length, ok = right(), bad = Object.keys(first).filter((id) => !first[id]), left = agDue().length;
      if (all) G.again.d = today();
      saveG();
      resultScreen({
        zh: '溫', c: 2, big: `${ok}/${list.length}`, stars: !all ? 0 : ok === list.length ? 3 : ok >= list.length * .6 ? 2 : 1, win: all,
        sub: `${all ? 'Xong ván ôn hôm nay' : 'Ván ôn chưa xong, câu chưa hỏi vẫn chờ trong sổ'} · đúng ngay ${ok} câu${bad.length ? `, ${bad.length} câu gặp lại ngày mai` : ''}<br>Trong sổ còn ${agOpen().length} câu${left ? `, hôm nay còn ${left} câu tới hạn` : ''}`,
        againLabel: left ? `Ôn tiếp ${Math.min(agSize(), left)} câu` : 'Xem sổ', again: () => (left ? playAgain(agSize()) : viewAgain()), home: '#/', homeLabel: 'Về sảnh',
        listTitle: 'Câu vẫn còn quên', listNote: bad.length ? 'Ngày mai sẽ hỏi lại các câu này.' : 'Không quên câu nào.', list: bad.map((id) => rows[id]).join('') || ' '
      });
    }
    show();
  }

  /* =====================================================================
     測 Trình độ TOCFL (2.30.0; người dùng 2026-12-23 "hệ thống sẽ dựa vào đúng, sai của người chơi áp dụng điểm TOCFL để tính nghe và đọc,
     người chơi nằm mức độ mấy", rồi "Ok được" với đề xuất năm phần)
     Mọi câu trả lời đi qua note() được ghi vào G.abil.a = [giờ, mã câu, trò, cấp 1–7, đúng 1 | sai 0, có pinyin trợ giúp 1 | 0].
     Từ đó ước hai điểm riêng trên thang 700 của bài thi thích ứng (tocfl.edu.tw/tocfl/index.php/test/cat/list/3): Nghe và Đọc.
     - Câu khó đúng thì tăng nhiều, câu dễ sai thì giảm nhiều; câu mới nặng hơn câu cũ (AB_FADE), giữ 120 câu gần nhất mỗi kỹ năng.
     - Dưới AB_MIN câu thì chưa xếp cấp. Muốn được xếp cấp X phải đã trả lời ít nhất AB_PROOF câu từ cấp X trở lên.
     - Ván Ôn câu sai không tính (đã biết đáp án). Gặp lại một câu trong cùng ngày cũng không tính; ngày khác thì thay kết quả cũ.
     - Độ khó từng cấp và trọng số từng trò là ước lượng của Claude, chưa chỉnh bằng điểm thi thật.
     Không tính: Bắt thanh điệu, Lật cặp, Ghép bộ thủ, Học bộ thủ (đề TOCFL nghe, đọc không hỏi) và truyện phố Nguyệt Hà.
     ===================================================================== */
  const AB_CUT = { l: CV_CUT, r: [[355, 'A1', '入門級'], [450, 'A2', '基礎級'], [490, 'B1', '進階級'], [570, 'B2', '高階級'], [610, 'C1', '流利級'], [690, 'C2', '精通級']] };
  const AB_HARD = { l: CV_HARD.concat(665), r: [0, 325, 415, 465, 540, 590, 650, 685] };   // độ khó câu cấp A1…C2+ trên thang của từng kỹ năng
  const AB_NAME = { l: ['聽', 'Nghe'], r: ['讀', 'Đọc'] };
  const AB_MIN = 10, AB_PROOF = 4, AB_KEEP = 120, AB_FADE = 0.985;
  // trò: [kỹ năng, trọng số, xác suất đoán mò trúng, có hiện pinyin khi đang hỏi]
  const AB_GAME = { conv: ['l', 1, .22], listen: ['l', .5, .25], nums: ['l', .4, .25], exl: ['l', 1, .33], exr: ['r', 1, .25], fill: ['r', 1, .25], order: ['r', .7, .03, 1], opp: ['r', .6, .25, 1], measure: ['r', .5, .25, 1], talk: ['r', .6, .33, 1], chain: ['r', .3, .5] };
  const abHash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = (Math.imul(h, 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
  // cấp của một câu từ khóa trong sổ; 0 = không biết (dữ liệu chưa tải hoặc câu đã bỏ)
  function abLv(g, k, x) {
    const n = (v) => (typeof v === 'number' ? v : Math.max(0, TOC.indexOf(v))), D = DATA.drill || {}, of = (o) => (o ? n(o.lv) : 0);
    switch (g) {
      case 'listen': case 'chain': return of(agWord(k));
      case 'conv': return of((DATA.conv || []).find((u) => u.id === k.slice(0, k.lastIndexOf(':'))));
      case 'exl': case 'exr': return EX.lv(k);
      case 'nums': return x ? [0, 1, 2, 2, 3][x.lv] || 0 : 0;   // Dễ, Vừa, Khó, Rất khó
      case 'fill': return of(k.startsWith('p:') ? (D.fpass || []).find((p) => p.id === k.slice(2, k.lastIndexOf(':'))) : (D.fill || []).find((q) => q.zh + '|' + q.a === k));
      case 'order': return of(DATA.sents.find((q) => q.zh === k));
      case 'measure': return of(D.liang.nouns.find((q) => (q.k || q.hz) === k));
      case 'opp': return of(D.fan.w[k.slice(1).split('|')[0]]);
      case 'talk': return of(DATA.talk.sits.find((q) => q.id === k.split(':')[0]));
      default: return 0;
    }
  }
  const abSkill = (r) => (AB_GAME[r[2]] || [])[0], abDay = (t) => Math.floor((t - new Date(t * 1000).getTimezoneOffset() * 60) / 86400);
  const abOrder = (a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1);
  function abTrim() {
    const left = { l: AB_KEEP, r: AB_KEEP };
    G.abil.a = G.abil.a.sort(abOrder).reverse().filter((r) => left[abSkill(r)]-- > 0).reverse();
  }
  function abAdd(g, k, ok, x) {
    const S = AB_GAME[g], lv = S && abLv(g, k, x); if (!lv) return;
    const id = abHash(g + ':' + k), A = G.abil.a, i = A.findIndex((r) => r[1] === id), t = nowS();
    if (i >= 0) { if (abDay(A[i][0]) === abDay(t)) return; A.splice(i, 1); }
    const py = S[3] ? !document.documentElement.classList.contains('no-pinyin') : g === 'listen' && (G.listen || {}).show === 'py';
    A.push([t, id, g, lv, ok ? 1 : 0, py ? 1 : 0]); abTrim(); abLog();
  }
  // mỗi ngày giữ điểm cuối ngày, để vẽ đường tiến bộ
  function abLog() {
    const l = abEst('l'), r = abEst('r'), H = G.abil.h; if (l.s || r.s) H[today()] = [l.s || 0, r.s || 0];
    Object.keys(H).sort((a, b) => a - b).slice(0, -120).forEach((d) => delete H[d]);
  }
  function abMerge(R) {
    const by = new Map(); G.abil.a.concat(Array.isArray(R.a) ? R.a.filter((r) => Array.isArray(r) && AB_GAME[r[2]]) : []).forEach((r) => { const o = by.get(r[1]); if (!o || r[0] > o[0]) by.set(r[1], r); });
    G.abil.a = [...by.values()]; abTrim();
    Object.entries(R.h || {}).forEach(([d, v]) => { if (+d < today() && !G.abil.h[d]) G.abil.h[d] = v; }); abLog();
  }
  /* Điểm một kỹ năng: { n: số câu, s: điểm (0 = chưa đủ câu), sd: sai số, lv: 0–6, cap: cấp kế đang thiếu câu làm bằng chứng, need: còn thiếu mấy câu } */
  function abScore(rows, k) {
    const C = AB_CUT[k], n = rows.length; if (n < AB_MIN) return { n, s: 0, lv: -1 };
    const ev = rows.map((r, i) => { const S = AB_GAME[r[2]]; return [AB_HARD[k][r[3]], r[4], S[1] * (r[5] ? .5 : 1) * AB_FADE ** (n - 1 - i), S[2]]; });
    let w = 0, m = 0, v = 0; const P = [];
    for (let t = 150; t <= 760; t += 5) {
      let q = -((t - 440) ** 2) / (2 * 130 ** 2);
      for (const [b, ok, wt, c] of ev) { const p = c + (1 - c) / (1 + Math.exp((b - t) / 50)); q += wt * Math.log(ok ? p : 1 - p); }
      P.push([t, q]);
    }
    const top = Math.max(...P.map((p) => p[1]));
    P.forEach((p) => { p[1] = Math.exp(p[1] - top); w += p[1]; m += p[0] * p[1]; });
    m /= w; P.forEach(([t, p]) => { v += (t - m) ** 2 * p; });
    let s = Math.max(190, Math.min(700, Math.round(m))), lv = C.filter((c) => s >= c[0]).length, cap = 0, need = 0;
    const proof = (x) => rows.filter((r) => r[3] >= x).length;
    while (lv > 0 && proof(lv) < AB_PROOF) { cap = lv; need = AB_PROOF - proof(lv); lv--; s = C[lv][0] - 1; }
    return { n, s, sd: Math.max(10, Math.round(Math.sqrt(v / w) / 5) * 5), lv, cap, need };
  }
  const abEst = (k) => abScore(G.abil.a.filter((r) => abSkill(r) === k), k);
  const abNow = () => ({ l: abEst('l'), r: abEst('r') });
  const abLvName = (lv) => (lv > 0 ? CV_CUT[lv - 1][1] : 'dưới A1');
  // cấp chung = cấp của kỹ năng thấp hơn; chưa đo đủ hai kỹ năng thì chưa có
  function abAll() { const { l, r } = abNow(); return l.s && r.s ? abLvName(Math.min(l.lv, r.lv)) : ''; }
  function abShort(k) { const e = abEst(k); return e.s ? `<b>${e.s}</b> ${abLvName(e.lv)}` : `<b>${e.n}</b>/${AB_MIN} câu`; }
  let abFrom = null;
  // dòng cuối màn kết quả: điểm chung thay đổi thế nào sau ván này
  function abLine() {
    const a = abFrom, b = abNow(); abFrom = null; if (!a) return '';
    const out = ['l', 'r'].filter((k) => b[k].n && (b[k].n !== a[k].n || b[k].s !== a[k].s)).map((k) => {
      const d = b[k].s - a[k].s, up = a[k].s && b[k].lv > a[k].lv;
      return `<span>${AB_NAME[k][0]} ${AB_NAME[k][1]} ${abShort(k)}${a[k].s && d ? `, ${d > 0 ? 'tăng' : 'giảm'} ${Math.abs(d)}` : ''}${up ? ', lên cấp' : ''}</span>`;
    });
    return out.length ? `<a class="lb-toc ab-go" href="#/level"><small>Trình độ TOCFL</small>${out.join('')}</a>` : '';
  }
  // lần đầu có bản này: lấy các câu đã trả lời trong 7 ngày qua ở sổ "câu đã gặp" (cũ hơn thì chỉ còn câu sai, lấy vào sẽ lệch)
  function abSeed() {
    if (G.abil.on) return;
    const ids = []; Object.entries(G.seen || {}).forEach(([g, S]) => { if (AB_GAME[g] && g !== 'nums') Object.entries(S).forEach(([k, r]) => { if (Array.isArray(r) && today() - r[0] < REST && !k.startsWith('p:')) ids.push([g, g === 'conv' ? k + ':0' : k, r]); }); });
    agLoad(ids.map(([g, k]) => g + ':' + k)).then((lost) => {
      if (lost.size) return;   // mất mạng: lần mở sau làm lại
      const have = new Set(G.abil.a.map((r) => r[1]));
      ids.forEach(([g, k, r]) => { const id = abHash(g + ':' + k), lv = abLv(g, k); if (lv && !have.has(id)) G.abil.a.push([r[0] * 86400, id, g, lv, r[1] ? 1 : 0, AB_GAME[g][3] && G.pinyin ? 1 : 0]); });
      abTrim(); abLog(); G.abil.on = 1; saveG();
      const old = $('.lb-stats'); if (old && G.abil.a.length) old.outerHTML = statsCard();
    });
  }

  // đường tiến bộ của một kỹ năng: điểm cuối mỗi ngày có chơi
  function abChart(k) {
    const i = k === 'l' ? 0 : 1, H = Object.entries(G.abil.h).map(([d, v]) => [+d, v[i]]).filter((r) => r[1]).sort((a, b) => a[0] - b[0]).slice(-30); if (H.length < 2) return '<p class="note">Chơi từ hai ngày trở lên thì ở đây có đường tiến bộ.</p>';
    const all = H.map((r) => r[1]), lo = Math.floor((Math.min(...all) - 15) / 50) * 50, hi = Math.min(700, Math.ceil((Math.max(...all) + 15) / 50) * 50), d0 = H[0][0], d1 = H[H.length - 1][0], e = H[H.length - 1];
    const x = (d) => 48 + (d - d0) / (d1 - d0) * 336, y = (s) => 16 + (hi - s) / (hi - lo) * 128, day = (d) => { const t = new Date(d * 864e5); return t.getUTCDate() + '/' + (t.getUTCMonth() + 1); };
    const grid = AB_CUT[k].filter((c) => c[0] > lo && c[0] < hi).map((c) => `<line x1="48" x2="384" y1="${y(c[0])}" y2="${y(c[0])}"/><text x="40" y="${y(c[0]) + 5}" text-anchor="end">${c[1]}</text>`).join('');
    return `<svg class="ab-svg ${k}" viewBox="0 0 400 176" role="img" aria-label="Điểm từ ${all[0]} ngày ${day(d0)} tới ${e[1]} ngày ${day(d1)}">${grid}<text x="48" y="170">${day(d0)}</text><text x="384" y="170" text-anchor="end">${day(d1)}</text>
      <polyline points="${H.map(([d, s]) => x(d).toFixed(1) + ',' + y(s).toFixed(1)).join(' ')}"/><circle cx="${x(e[0]).toFixed(1)}" cy="${y(e[1]).toFixed(1)}" r="5"/></svg>`;
  }
  const AB_HELP = { l: [['conv', '播', 'Nghe hội thoại'], ['listen', '聽', 'Nghe chọn chữ'], ['nums', '數', 'Nghe số']], r: [['fill', '填', 'Điền từ'], ['order', '句', 'Xếp câu'], ['opp', '反', 'Trái nghĩa']] };
  /* Con đường từ A1 tới C2: các mốc cách đều, hai điểm sáng Nghe và Đọc đứng đúng chỗ giữa hai mốc; càng lên cao trời càng sáng.
     Vị trí lần xem trước nhớ ở G.abil.at (từng máy) để điểm sáng đi từ chỗ cũ tới chỗ mới. */
  const abPos = (k, s) => { const C = AB_CUT[k].map((c) => c[0]), a = [190].concat(C, 730), i = Math.max(1, a.findIndex((v) => v > s)); return Math.max(.08, Math.min(.92, (i - 1 + (s - a[i - 1]) / (a[i] - a[i - 1])) / 6.6)); };
  const abY = (u) => 74 - 56 * u ** 1.5;
  function abPath(E) {
    const at = {}; ['l', 'r'].forEach((k) => { if (E[k].s) at[k] = abPos(k, E[k].s); });
    const pts = Array.from({ length: 41 }, (_, i) => `${i * 2.5},${abY(i / 40).toFixed(2)}`).join(' '), top = Math.max(0, ...Object.values(at));
    return `<div class="ab-sky" id="ab-sky" style="--sun:${top.toFixed(2)}" role="img" aria-label="${['l', 'r'].map((k) => `${AB_NAME[k][1]}: ${E[k].s ? abLvName(E[k].lv) : 'chưa đo'}`).join(', ')}">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,100 ${pts} 100,100"/><polyline points="${pts}"/></svg>
      ${CV_CUT.map((c, i) => `<i class="${(i + 1) / 6.6 <= top ? 'on' : ''}" style="--x:${((i + 1) / 6.6 * 100).toFixed(1)}%;--y:${abY((i + 1) / 6.6).toFixed(1)}%"><b>${c[1]}</b></i>`).join('')}
      ${Object.entries(at).map(([k, u]) => `<span class="ab-dot ${k}" data-k="${k}" style="--x:${(u * 100).toFixed(1)}%;--y:${abY(u).toFixed(1)}%"><b>${AB_NAME[k][1]}</b></span>`).join('')}</div>`;
  }
  function abTravel(E) {
    const box = $('#ab-sky'), was = G.abil.at || {}; if (!box) return;
    const now = {}; $$('.ab-dot', box).forEach((el) => {
      const k = el.dataset.k, u = now[k] = abPos(k, E[k].s), a = was[k] == null ? .08 : was[k]; if (Math.abs(u - a) < .004 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const W = box.clientWidth, H = box.clientHeight;
      el.animate(Array.from({ length: 25 }, (_, i) => { const v = a + (u - a) * i / 24; return { transform: `translate(${((v - u) * W).toFixed(1)}px, ${((abY(v) - abY(u)) / 100 * H).toFixed(1)}px)` }; }), { duration: 1400, delay: 200, fill: 'backwards', easing: 'cubic-bezier(.22, 1, .36, 1)' });
    });
    if (JSON.stringify(now) !== JSON.stringify(was)) { G.abil.at = now; saveG(); }
  }
  /* Kỹ năng cần kéo lên (trang Trình độ và nút ở sảnh): cái thấp cấp hơn; cùng cấp thì cái còn xa cấp kế hơn; chưa đo thì đo trước. */
  function weakPick(E = abNow()) {
    const far = (k) => (E[k].s ? E[k].lv * 1000 - ((AB_CUT[k][E[k].lv] || [E[k].s])[0] - E[k].s) : -1e6 + E[k].n), weak = far('l') <= far('r') ? 'l' : 'r';
    const next = E[weak].s ? Math.min(6, Math.max(1, E[weak].lv + 1)) : 0, H = AB_HELP[weak];
    return { weak, next, H, lv: weak === 'r' && next ? TOC[next] : '' };
  }
  // bấm vào thì trò mở sẵn đúng cấp nên luyện
  const weakGo = (el, W) => { if (el && W.lv) el.addEventListener('click', () => { G.fill.lv = W.lv; saveG(); }); };
  function weakBtn() {
    const W = weakPick(), H = W.H[0];
    return `<a class="btn lb-weak" href="#/${H[0]}"><b>${W.next ? 'Luyện phần yếu' : 'Luyện để xếp cấp'}</b><span>${AB_NAME[W.weak][1]}: ${H[2]}${W.lv ? ' ' + W.lv : ''}</span></a>`;
  }
  function viewLevel(arg) {
    if (arg === 'do') { viewPlace(); return; }
    const E = abNow(), all = abAll(), low = Math.min(E.l.lv, E.r.lv), zh = all && low > 0 ? CV_CUT[low - 1][2] : '';
    const skill = (k) => {
      const e = E[k], C = AB_CUT[k], up = C[e.lv], a = [190].concat(C.map((c) => c[0])), base = a[Math.max(0, e.lv)];
      const tip = !e.s ? `Thêm <b>${AB_MIN - e.n}</b> câu nữa để xếp cấp`
        : e.cap ? `Thêm <b>${e.need}</b> câu từ cấp ${abLvName(e.cap)} trở lên để xét lên cấp`
          : up ? `Còn <b>${up[0] - e.s}</b> điểm tới ${up[1]}` : 'Bạn đã ở cấp cao nhất';
      return `<details class="card ab-card ${k}" data-k="${k}"><summary><span class="ab-h"><span class="zh no-tone">${AB_NAME[k][0]}</span> ${AB_NAME[k][1]}</span>
        ${e.s ? `<span class="ab-pt"><b>${abLvName(e.lv)}</b><span>${e.s}<small>/700</small></span></span>` : `<span class="ab-pt"><b>${e.n}</b><span><small>/${AB_MIN} câu</small></span></span>`}
        <span class="ab-bar"><i style="--x:${(!e.s ? e.n / AB_MIN * 100 : up ? (e.s - base) / (up[0] - base) * 100 : 100).toFixed(0)}%"></i></span><span class="ab-tip"><span>${tip}</span>${e.s ? `<small>sai số ±${e.sd}</small>` : ''}</span><span class="note ab-more">Tiến bộ và câu hay sai</span></summary>
        <div class="ab-in">${abChart(k)}<h3>Câu hay sai gần đây</h3><div class="gm-review" data-bad="${k}"><p class="note">Đang tải…</p></div></div></details>`;
    };
    const W = weakPick(E), { weak, next, H } = W, nm = AB_NAME[weak][1].toLowerCase();
    app.innerHTML = `${back('#/', 'Trò chơi')}
      <div class="pg pg-level"><section class="card ab-top"><div class="ab-now"><h1>Trình độ TOCFL</h1>
          ${all ? `<p class="ab-big">${all}${zh ? ` <span class="zh no-tone">${zh}</span>` : ''}</p><p class="note">Cấp chung lấy theo kỹ năng thấp hơn</p>` : '<p>Làm bài đo nhanh 20 câu, hoặc cứ chơi các trò, web tự tính từ câu đúng và câu sai của bạn.</p>'}</div>
        ${abPath(E)}<a class="btn${all ? '' : ' primary'}" href="#/level/do">${all ? 'Đo lại 20 câu' : 'Đo nhanh 20 câu'}</a></section>
      ${skill('l')}${skill('r')}
      <section class="card pg-card ab-how"><h2>Hôm nay nên luyện ${nm}</h2>
        <p>${!next ? `Web chưa đủ câu ${nm} để xếp cấp.` : weak === 'l' ? 'Trò này tự chọn bài hợp sức nghe của bạn, đúng thì khó dần.' : `Chọn câu cấp ${TOC[next]} để điểm đọc đi lên.`}</p>
        <a class="btn${all ? ' primary' : ''}" id="ab-play" href="#/${H[0][0]}"><span class="zh no-tone">${H[0][1]}</span> ${H[0][2]}${W.lv ? ' ' + W.lv : ''}</a>
        <div class="ab-help">${H.slice(1).map(([g, z, t]) => `<a class="btn" href="#/${g}"><span class="zh no-tone">${z}</span> ${t}</a>`).join('')}</div>
        <details class="gm-how"><summary>Cách tính điểm</summary><p class="note gm-note">Thang 700 và mốc từng cấp lấy theo bài thi TOCFL thích ứng trên máy tính. Đúng câu khó thì tăng nhiều, sai câu dễ thì giảm nhiều, câu mới nặng hơn câu cũ. Câu có pinyin trợ giúp chỉ tính một nửa, vì đề thi không có pinyin. Nghe tính từ Kỳ thi TOCFL, Nghe hội thoại, Nghe chọn chữ, Nghe số. Đọc tính từ Kỳ thi TOCFL, Điền từ, Xếp câu, Trái nghĩa đồng nghĩa, Lượng từ, Nối chữ, phần luyện theo chủ đề của Giao tiếp. Bắt thanh điệu, Lật cặp, bộ thủ, truyện phố Nguyệt Hà và ván Ôn câu sai không tính. Đây là điểm máy ước từ trò chơi, không phải điểm thi thật.</p></details></section></div>`;
    abTravel(E);
    weakGo($('#ab-play'), W);
    $$('.ab-card').forEach((c) => c.addEventListener('toggle', () => {
      const k = c.dataset.k, ids = agOpen().filter((id) => (AB_GAME[agCut(id)[0]] || [])[0] === k).sort((a, b) => G.note[a][0] - G.note[b][0] || G.note[b][2] - G.note[a][2]).slice(0, 6);
      agLoad(ids).then((lost) => {
        const el = $(`[data-bad="${k}"]`); if (!el) return;
        el.innerHTML = ids.map((id) => { const [g, key] = agCut(id), q = lost.has(g) ? null : AGQ[g](key, G.note[id][3]); return q ? q.row : ''; }).join('') || `<p class="note">${lost.size ? 'Chưa tải được, kiểm tra mạng rồi mở lại.' : 'Chưa có câu sai nào.'}</p>`;
      });
    }, { once: true }));
  }

  /* Đo nhanh: 10 câu đọc rồi 10 câu nghe, tự khó dần. Đúng thì câu sau khó hơn, sai thì dễ lại; không mạng, không xếp hạng. */
  const PLACE_N = 10;
  function viewPlace() {
    const voice = !!window.speechSynthesis;
    startScreen({
      zh: '測', c: 1, title: 'Đo nhanh trình độ', desc: `${PLACE_N} câu đọc${voice ? `, rồi ${PLACE_N} câu nghe` : ''}. Đúng thì câu sau khó hơn, sai thì dễ lại. Làm xong có điểm và cấp TOCFL cho từng kỹ năng.`,
      opts: [], time: () => `Khoảng ${voice ? 10 : 4} phút`,
      note: `Không biết thì cứ chọn đại hoặc để hết giờ, máy đã tính cả phần đoán mò. ${voice ? 'Phần nghe cần bật âm lượng, mỗi bài chỉ đọc một lần. ' : 'Máy này chưa có giọng đọc tiếng Trung nên chỉ đo được phần đọc. '}Câu sai tự vào sổ Ôn câu sai.`,
      go: () => agLoad(['fill:', 'conv:']).then((lost) => {
        if (!/^#\/level\/do/.test(location.hash)) return;
        if (lost.size) { app.innerHTML = '<div class="card"><p><b>⚠ LỖI:</b> Chưa Tải Được Câu Hỏi.</p><p class="note">ℹ: Kiểm tra mạng rồi mở lại trang này.</p><p><a href="#/">Về trang trò chơi</a></p></div>'; return; }
        playPlace(voice);
      })
    });
  }
  function playPlace(voice) {
    const plan = voice ? ['r', 'l'] : ['r'], used = new Set(), done = { r: 0, l: 0 }, right = { r: 0, l: 0 }, wrong = [], LEN = plan.length * PLACE_N;
    let part = 0, ck = null, tmr = 0, ended = false, mute = false, aim = 0;
    const from = { l: abEst('l'), r: abEst('r') };
    const quit = () => { if (ck) ck.stop(); clearTimeout(tmr); nxStop(); Cast.stop(); cleanup = null; };
    const begin = () => { const e = from[plan[part]]; aim = e.s ? Math.max(340, Math.min(620, e.s - 20)) : 420; };
    // câu gần độ khó đang nhắm nhất, ưu tiên câu chưa từng gặp
    function pick(k) {
      const H = AB_HARD[k], seen = seenOf(k === 'r' ? 'fill' : 'conv'), old = new Set(G.abil.a.map((r) => r[1]));
      const list = k === 'r' ? DATA.drill.fill.map((q) => [q.zh + '|' + q.a, TOC.indexOf(q.lv), q]) : DATA.conv.filter((u) => u.q.length === 1).map((u) => [u.id, u.lv, u]);
      let best = null, cost = 1e9;
      for (const [id, lv, x] of list) {
        if (used.has(id)) continue;
        const c = Math.abs(H[lv] - aim) + Math.random() * 24 + (seen[id] || old.has(abHash(k === 'r' ? 'fill:' + id : 'conv:' + id + ':0')) ? 60 : 0);
        if (c < cost) { cost = c; best = [id, lv, x]; }
      }
      return best;
    }
    music('conv');
    function show() {
      const k = plan[part], hit = pick(k); if (!hit) { finish(); return; }
      const [id, lv, x] = hit, g = k === 'r' ? 'fill' : 'conv', key = k === 'r' ? id : id + ':0', q = AGQ[g](key), opts = shuffle(q.opts), no = done.r + done.l + 1;
      used.add(id); cleanup = quit; let over = false, open = k === 'r';
      app.innerHTML = `<div class="gm-full ls-full v2 ag-full">
        ${hudBar('ab-stop', [['Câu', `<b>${no}</b><small>/${LEN}</small>`], ['Đúng', `<b>${right.r + right.l}</b>`], ['Phần', `<b>${AB_NAME[k][1]}</b>`]])}
        ${arena('again', `${Scene.html('again', Scene.lit(no / LEN * 6))}${timeBar('ab-clock')}
        <div class="card or-q fl-q ag-q"><p class="ag-from"><span>${AB_NAME[k][1]}</span></p>${k === 'l' ? `<span class="ag-ear ab-ear" aria-hidden="true">${ic('vol')}</span>` : ''}${q.head || ''}<p class="note ag-ask">${esc(k === 'l' ? 'Nghe một lần rồi chọn đáp án' : q.ask)}</p></div>
        <div class="ls-opts ag-opts ${q.cls || ''}${k === 'l' ? ' wait' : ''}" id="ag-opts">${opts.map(([h], i) => `<button class="ls-opt ag-o" data-i="${i}">${h}</button>`).join('')}</div>`)}
        <div class="or-acts" id="ab-acts"></div></div>`;
      fitFull(); Scene.at($('#ag-opts'), 0, -60);
      $('#ab-stop').addEventListener('click', finish);
      $('#ag-opts').addEventListener('click', (e) => { const b = e.target.closest('.ag-o'); if (b && open) answer(+b.dataset.i); });
      const start = () => { if (!over && $('#ab-clock')) { open = true; $('#ag-opts').classList.remove('wait'); ck = clock('ab-clock', q.sec, () => answer(-1)); } };
      ck = null;
      if (k === 'r') start();
      else Cast.run(x.s.map((l) => ({ t: l[1], man: l[0] === 'm', rate: CV_RATE[lv] })).concat(x.q[0].q ? { t: x.q[0].q[0], man: false, rate: .95 } : []), { end: start, dead: () => { if (!over) { over = true; mute = true; finish(); } } });
      function answer(i) {
        if (over) return; over = true; if (ck) ck.stop(); Cast.stop();
        const ok = i >= 0 && !!opts[i][1];
        note(g, key, ok); seenOf(g)[id] = [today(), ok ? 1 : 0]; saveG();
        done[k]++; if (ok) right[k]++; else wrong.push(q.row);
        // bước đầu dài, về sau ngắn dần, để mười câu đủ đi từ A1 tới C2
        const step = Math.max(16, 72 - done[k] * 7); aim = Math.max(325, Math.min(AB_HARD[k][k === 'l' ? 6 : 7], aim + (ok ? step : -step)));
        $$('.ag-o').forEach((b, j) => b.classList.add(opts[j][1] ? 'hit' : j === i ? 'wrong' : 'off')); $('#ag-opts').classList.add('done');
        if (q.gap) $$('.ag-q .fl-gap').forEach((b, j) => { b.textContent = [].concat(q.gap)[j] || ''; b.classList.add(ok ? 'ok' : 'bad'); });
        sfx(ok ? 'ok' : 'bad'); deskPush(q.hist[0], q.hist[1], ok);
        tmr = setTimeout(() => { if (done[k] >= PLACE_N) { part++; if (part >= plan.length) { finish(); return; } begin(); } show(); }, 1500);
      }
    }
    function finish() {
      if (ended) return; ended = true; quit(); lastSong = null; Music.stop();
      const E = abNow(), n = done.r + done.l, all = abAll(), full = n >= LEN;
      resultScreen({
        zh: '測', c: 1, big: all || `${right.r + right.l}/${n}`, win: full,
        sub: ['r', 'l'].map((k) => (E[k].s ? `${AB_NAME[k][1]} <b>${E[k].s}</b>/700, cấp <b>${abLvName(E[k].lv)}</b>, sai số khoảng ±${E[k].sd}` : `${AB_NAME[k][1]}: mới có ${E[k].n}/${AB_MIN} câu nên chưa xếp cấp`)).join('<br>'),
        extra: `<p class="note cv-foot">${mute ? 'Máy chưa đọc được tiếng Trung nên phần nghe chưa đo. Hãy bật âm lượng, mở bằng Chrome và cài giọng tiếng Trung (Đài Loan). ' : full ? '' : 'Bài đo dừng giữa chừng, các câu đã trả lời vẫn được tính. '}Chơi thêm các trò thì điểm càng sát. Đây là điểm máy ước, không phải điểm thi thật.</p>`,
        againLabel: 'Đo lại', again: () => playPlace(voice), home: '#/level', homeLabel: 'Xem trang Trình độ',
        listTitle: 'Câu chưa đúng', listNote: wrong.length ? 'Các câu này đã vào sổ Ôn câu sai.' : 'Không sai câu nào.', list: n ? wrong.join('') || ' ' : ''
      });
    }
    begin(); show();
  }

  /* 考 Kỳ thi TOCFL: phòng thi, chấm điểm, kết quả nằm ở games/exam.js */
  if (window.Exam) EX = window.Exam({
    $, $$, app, esc, G, saveG, DATA, shuffle, today, note, lvTag, sayBtn, ic, back, Cast, clock, timeBar, startScreen, seenOf, dataUrl, cvLoad, flLoad, fitFull, hitKey, optIdx, zhOpt, abLine,
    AB_CUT, AB_HARD, CV_RATE, CV_KIND, TOC, ns: NS, gnow, quiet: () => { lastSong = null; Music.stop(); }, onLeave: (f) => { cleanup = f; }
  });

  /* 程 Hành trình mỗi ngày: chọn chặng, đếm giờ, chuỗi ngày, quà nằm ở games/day.js */
  if (SITE.solo && window.Day && EX) DY = window.Day({
    $, $$, app, esc, G, saveG, TOC, today, lvTag, sayBtn, back, sfx, dataUrl, keep: () => ls.set(GKEY, JSON.stringify(G)), exam: () => G.exam.h, level: abNow, weak: (E) => weakPick(E).weak,
    due: () => agDue().length, againDone: agDone, duel: () => (DUEL.on ? DUEL.game || 'duel' : ''), icon: (v) => LIFE_ICON[v][0], iconName: (v) => LIFE_NAMES.find((x) => x[0] === v)[1]
  });

  /* Thử nói bằng micro: đo máy nhận giọng tiếng Trung tới đâu, nằm ở games/mic.js */
  if (SITE.solo && window.Mic) MC = window.Mic({ $, app, esc, back, sayBtn, ns: NS, quiet: () => { lastSong = null; Music.stop(); }, onLeave: (f) => { cleanup = f; } });

  /* 象 Bộ thủ bằng hình: 214 hình cử động, hình biến thành chữ, nằm ở games/hinh.js */
  if (SITE.solo && window.Hinh) HX = window.Hinh({
    $, $$, app, esc, back, sayBtn, sfx, rad: () => DATA.bjRad, main: radMain, alt: radAlt, vars: radVar, ex: radEx, from: () => hxFrom, onLeave: (f) => { cleanup = f; },
    get: (u) => fetch(dataUrl(u)).then((r) => { if (!r.ok) throw new Error(u); return r.json(); })
  });

  /* ---------- khởi động ---------- */
  /* v5.16.0 (người dùng 2026-12-21 "xóa web trò chơi trong web học"): /games không còn trong web học, chuyển sang /choi.
     Lần đầu mở /choi, gộp kỷ lục + câu đã gặp của trang /games cũ (cùng tên miền nên đọc được 'tocfl.games') để không mất tiến trình. */
  if (SITE.solo && !ls.get('choi.fromGames')) {
    try { const old = readJSON('tocfl.games', null); if (old) { mergeGames(old); ls.set(GKEY, JSON.stringify(G)); } } catch (e) { /* bỏ qua */ }
    ls.set('choi.fromGames', '1');
  }
  noteSeed();
  applySettings();
  if (SITE.solo) {
    Lobby.sfx = sfx;
    // trình duyệt chỉ cho phát tiếng sau lần chạm đầu tiên
    ['pointerup', 'keydown'].forEach((ev) => addEventListener(ev, () => { if (G.sound !== false || G.music !== false) try { Sound.ctx(); } catch (e) { /* bỏ qua */ } }, { once: true }));
  }
  window.addEventListener('hashchange', route);
  Promise.all([load(), SITE.solo && Lobby.load(dataUrl('data/lobby.json'))]).then(() => { route(); abSeed(); Sync.start(); emPaint(); tierCheck(); }).catch((e) => {
    app.innerHTML = `<div class="card"><p><b>LỖI:</b> Không Tải Được Trò Chơi.</p><p class="note">Kiểm tra mạng rồi tải lại trang. (${esc(e.message)})</p></div>`;
  });
})();

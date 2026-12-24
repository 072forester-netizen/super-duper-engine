/* =====================================================================
   程 Hành trình mỗi ngày (2.37.0; ForesterX 2026-12-23 chọn "Hành trình mỗi ngày": lộ trình 2 giờ mỗi ngày theo phần yếu, có chuỗi ngày học và phần thưởng)
   Mỗi ngày một lộ trình gồm vài chặng, mỗi chặng là một trò có sẵn với số phút và cấp đã chọn. Bản mô tả chung: DESIGN.md §9.
   G.day = { min, d, pv, pt, p, s, ok, x, h, g, best }
     p: các chặng [trò, phút, cấp, lý do] · s: giây học từng trò hôm nay · ok: chặng đã xong (xong rồi thì giữ) · x: hôm nay không thi thử
     h[ngày] = [giây học, 1 nếu xong cả hành trình] · g[trò] = ngày gần nhất có luyện · best: chuỗi dài nhất
   Chuỗi, ngày nghỉ, số thẻ đều tính lại từ h nên hai máy gộp vào không lệch. games.js gọi Day(K) và đưa sang các hàm dùng chung.
   ===================================================================== */
window.Day = (K) => {
  'use strict';
  const { $, $$, app, esc, G, TOC, today } = K, voice = !!window.speechSynthesis;
  const KEEP_S = 20 * 60, IDLE_MS = 90000, REST_EVERY = 5, REST_MAX = 2;
  const GAME = {   // chữ, tên, giá trị với bài thi TOCFL, câu nói khi chưa có gì nổi bật
    level: ['測', 'Đo nhanh trình độ'], again: ['溫', 'Ôn câu sai'], exam: ['考', 'Kỳ thi TOCFL'], taipei: ['話', 'Giao tiếp', 0, 'Đáp chuyện như đang nhắn tin thật'],
    conv: ['播', 'Nghe hội thoại', 1, 'Có trong phần thi Nghe của mọi Band'], listen: ['聽', 'Nghe chọn chữ', .6, 'Phân biệt các từ đọc gần giống nhau'], nums: ['數', 'Nghe số', .3, 'Giá tiền, giờ, ngày tháng nghe là hiểu ngay'],
    fill: ['填', 'Điền từ', 1, 'Có trong phần thi Đọc của mọi Band'], order: ['句', 'Xếp câu', .7, 'Quen trật tự từ trong câu'], opp: ['反', 'Trái nghĩa', .4, 'Thêm từ vựng theo cặp'], measure: ['量', 'Lượng từ', .35, 'Dùng đúng 本, 張, 件, 條'], chain: ['接', 'Nối chữ', .3, 'Nhớ từ ghép qua từng chữ'],
    tones: ['聲', 'Bắt thanh điệu', .5, 'Nhớ thanh của từng chữ'], pairs: ['對', 'Lật cặp', .5, 'Nghe từ rồi tìm chữ hoặc nghĩa thật nhanh'], parts: ['部', 'Ghép bộ thủ', .5, 'Nhớ chữ qua từng bộ phận'], radicals: ['首', 'Học bộ thủ', .35, 'Thấy bộ thủ là đoán được nghĩa']
  };
  const POOL = { l: ['conv', 'listen', 'pairs', 'nums'], r: ['fill', 'order', 'opp', 'measure', 'chain'], w: ['tones', 'parts', 'radicals', 'measure', 'opp', 'chain'] };
  const SIZE = {   // phút từng chặng: đầu buổi, phần yếu, phần kia, phần yếu lần hai, từ và chữ, truyện
    30: { warm: 10, a: 10, b: 10 }, 60: { warm: 10, a: 15, b: 15, w: 10, t: 10 }, 120: { warm: 15, a: 25, b: 20, a2: 20, w: 15, t: 25 }
  };
  const D = G.day = Object.assign({ min: 120, d: 0, pv: 0, pt: 0, p: [], s: {}, ok: {}, x: 0, h: {}, g: {}, best: 0 }, G.day);
  const now = () => performance.now(), nameOf = (g) => GAME[g][1], isDone = (p) => !!D.ok[p[0]], sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const full = () => D.p.length > 0 && D.p.every(isDone), next = () => D.p.find((p) => !isDone(p));

  /* ---------- chọn chặng ---------- */
  // các câu gần đây của một trò: [số câu, số đúng]
  function recent(g) {
    const id = g === 'radicals' ? 'rad' : g === 'taipei' ? 'talk' : g, since = Date.now() / 1000 - 21 * 86400;
    let rows = G.abil.a.filter((r) => r[2] === id && r[0] > since).map((r) => r[4]);
    if (!rows.length) rows = Object.values((G.seen || {})[id] || {}).filter((r) => Array.isArray(r) && today() - r[0] < 7).map((r) => r[1]);
    rows = rows.slice(-40); return [rows.length, rows.filter(Boolean).length];
  }
  const examWeak = (g) => { const h = K.exam()[0]; return h && Date.now() - h.t < 14 * 864e5 ? (h.w || []).find((w) => w[0] === g) : null; };
  const gone = (g) => (D.g[g] ? today() - D.g[g] : 99);
  function need(g) {
    const [n, ok] = recent(g);
    return (GAME[g][2] || 0) * .4 + (1 - (ok + 2) / (n + 3)) + (examWeak(g) ? .35 : 0) + (gone(g) >= 3 ? .1 : gone(g) === 1 ? -.08 : 0);
  }
  const best = (pool, not) => POOL[pool].filter((g) => !not.includes(g)).sort((a, b) => need(b) - need(a))[0];
  function why(g, E, weak) {
    const w = examWeak(g), [n, ok] = recent(g), k = POOL.l.includes(g) ? 'l' : POOL.r.includes(g) ? 'r' : '';
    if (w) return `Kỳ thi gần nhất: ${w[1]} đúng ${w[2]}/${w[3]} câu`;
    if (n >= 8 && ok / n < .75) return `Gần đây đúng ${ok}/${n} câu`;
    if (k && k === weak && E.l.s && E.r.s) return `Phần ${k === 'l' ? 'Nghe' : 'Đọc'} đang yếu hơn phần ${k === 'l' ? 'Đọc' : 'Nghe'}`;
    if (gone(g) < 99 && gone(g) >= 3) return `Đã ${gone(g)} ngày chưa luyện`;
    return GAME[g][3];
  }
  // cấp nên luyện: trên cấp hiện tại một bậc, cùng luật với nút Luyện phần yếu
  const aim = (E, k) => (E[k].s ? Math.min(6, Math.max(1, E[k].lv + 1)) : 2);
  function stage(g, m, E, weak) {
    const lv = /^(level|again|exam|conv|taipei|radicals)$/.test(g) ? 0 : aim(E, POOL.l.includes(g) ? 'l' : 'r');
    return [g, m, lv, g === 'level' ? 'Để web biết phần nào của bạn yếu hơn' : g === 'again' ? `${K.due()} câu từng sai tới hạn hôm nay` : g === 'exam' ? 'Chủ nhật thi thử, coi tuần này tiến tới đâu' : why(g, E, weak)];
  }
  function build(min) {
    const Z = SIZE[min], E = K.level(), raw = !E.r.s || (voice && !E.l.s), weak = !voice ? 'r' : K.weak(E), other = !voice ? 'r' : weak === 'l' ? 'r' : 'l', out = [], used = () => out.map((p) => p[0]);
    const put = (g, m) => { if (g && m) out.push(stage(g, m, E, weak)); }, last = K.exam()[0];
    const warm = raw && !D.ok.level ? 'level' : K.due() && !K.againDone() ? 'again' : '';
    const w0 = warm === 'level' ? 10 : warm ? Math.max(3, Math.min(Z.warm, Math.ceil(K.due() * .6))) : 0, spare = Z.warm - w0, tail = min === 30 && spare >= 8;   // bài đo chừng 10 phút, mỗi câu ôn hơn nửa phút; dư giờ thì dồn sang chặng sau
    put(warm, w0);
    if (new Date().getDay() === 0 && !raw && !D.x && min >= 60 && !(last && Date.now() - last.t < 4 * 864e5) && (voice || min === 120)) {
      put('exam', voice ? (min === 120 ? 85 : 25) : 60);
      if (!voice) put(best('w', used()), 20);
      put(voice && min === 60 ? best('r', used()) : 'taipei', (voice ? 20 : 25) + (voice && min === 60 ? 5 : 0) + spare);
      return out;
    }
    put(best(weak, used()), Z.a + (tail ? 0 : spare)); put(best(other, used()), Z.b); put(best(weak, used()), Z.a2); put(best('w', used()), Z.w || (tail ? spare : 0)); put('taipei', Z.t);
    return out;
  }
  // đổi số phút, đo xong trình độ, bỏ bài thi: giữ chặng đã xong hoặc đang học dở, xếp lại phần còn lại
  function rebuild(redo) {
    const old = redo ? [] : D.p.filter((p) => isDone(p) || (D.s[p[0]] || 0) >= 60), out = old.slice(); let left = D.min - sum(old.map((p) => p[1]));
    for (const p of build(D.min)) { if (left < 5) break; if (out.some((o) => o[0] === p[0])) continue; const m = old.length ? Math.min(p[1], left) : p[1]; out.push([p[0], m, p[2], p[3]]); left -= m; }
    D.p = out; D.pv++; D.pt = Date.now();
  }
  function roll() {
    if (D.d === today() && D.p.length) return;
    Object.assign(D, { d: today(), s: {}, ok: {}, x: 0, pv: 0 }); rebuild(true); D.pv = 0; keep();
  }
  const WAY = {   // mở trò đúng cấp của chặng
    fill: (n) => { G.fill.lv = TOC[n]; }, order: (n) => { G.order.lv = TOC[n]; }, parts: (n) => { G.parts.lv = String(n); }, nums: (n) => { G.nums.lv = Math.min(3, n); }
  };
  let on = false;   // đang đi theo hành trình: màn kết quả có đường sang chặng kế
  function go(p) {
    on = true; const [g, m, lv] = p;
    if (lv) (WAY[g] || ((n) => { G[g].lv = n; }))(lv);
    if (g === 'again') G.again.n = K.due() > 10 && m >= 10 ? 20 : 10;
    if (g === 'exam') G.exam.sk = !voice ? 'r' : m >= 60 ? 'lr' : 'l';
    if (g === 'exam') { const E = K.level(), n = Math.min(aim(E, 'l'), aim(E, 'r')); G.exam.band = n <= 2 ? 'A' : n <= 4 ? 'B' : 'C'; }
    K.saveG(); location.hash = g === 'level' ? '#/level/do' : '#/' + g;
  }

  /* ---------- đếm giờ học ----------
     Chỉ tính lúc đang trong ván, trong truyện hoặc trong phòng thi, trang đang mở, và còn chạm hoặc còn nghe đọc trong 90 giây gần nhất. */
  let last = now(), touched = now(), saved = 0;
  ['pointerdown', 'pointermove', 'keydown', 'touchmove', 'wheel'].forEach((e) => addEventListener(e, () => { touched = now(); }, { passive: true, capture: true }));
  function playing() {
    if (!$('.gm-full, .tw')) return '';
    const g = K.duel() || location.hash.replace(/^#\/?/, '').split('/')[0]; return GAME[g] ? g : '';
  }
  const keep = () => { D.h[D.d] = [Math.max(Math.round(sum(D.s)), (D.h[D.d] || [0])[0]), full() || (D.h[D.d] || [])[1] ? 1 : 0]; if (!D.h[D.d][0] && !D.h[D.d][1]) delete D.h[D.d]; D.best = Math.max(D.best, streak().best); K.keep(); };
  function tick() {
    const t = now(), dt = Math.min(2000, t - last) / 1000; last = t;
    if (document.hidden) return;
    if (window.speechSynthesis && speechSynthesis.speaking) touched = t;
    const g = playing(); if (g || D.d !== today()) roll();
    if (g && t - touched < IDLE_MS) {
      D.s[g] = (D.s[g] || 0) + dt; D.g[g] = D.d;
      if (t - saved > 10000) { saved = t; keep(); }
    }
    check();
  }
  function met([g, m]) {
    const s = D.s[g] || 0;
    if (g === 'again') return K.againDone() || !K.due();
    if (g === 'level') { const E = K.level(); return !!E.r.s && (!voice || !!E.l.s || s >= m * 60); }   // máy có giọng đọc mà không phát ra tiếng thì không kẹt ở đây
    if (g === 'exam') { const h = K.exam()[0]; return !!h && h.done === today(); }
    return s >= m * 60;
  }
  function check() {
    if (D.d !== today()) return;
    const hit = D.p.filter((p) => !isDone(p) && met(p)); if (!hit.length) return;
    const was = streak(), had = !!(D.h[D.d] || [])[1];
    hit.forEach((p) => { D.ok[p[0]] = 1; });
    if (hit.some((p) => p[0] === 'level')) rebuild();
    keep(); K.saveG();
    const all = full(), gift = GIFTS.find(([n]) => was.best < n && D.best >= n), n = next();
    if (all && !had) { K.sfx('win'); pop(`Xong hành trình hôm nay!${gift ? ' Mở khóa biểu tượng mạng mới.' : ''}`, 'Xem thưởng'); }
    else { K.sfx('go'); pop(`Xong chặng ${nameOf(hit[0][0])}.${gift ? ' Mở khóa biểu tượng mạng mới.' : ''}${n ? ` Chặng kế: ${nameOf(n[0])}.` : ''}`, 'Về Hành trình'); }
    if ($('.pg-day')) view();
  }
  // tấm báo nhỏ ở trên; trong ván thì chỉ báo, không có đường rời ván
  function pop(text, label) {
    const old = $('.dy-pop'); if (old) old.remove();
    const here = $('.pg-day'), play = !!$('.gm-full'), link = !play && !here;
    if (play) text = text.split(/[.!] /)[0].replace(/[.!]$/, '');   // trong ván: một dòng ngắn, không che câu hỏi và nút Dừng
    document.body.insertAdjacentHTML('beforeend', `<div class="dy-pop${play ? ' play' : ''}" role="status"><span>${esc(text)}</span>${link ? `<a href="#/day">${label}</a>` : ''}</div>`);
    const el = $('.dy-pop'); el.addEventListener('click', () => el.remove()); setTimeout(() => el.remove(), play ? 3500 : 7000);
  }

  /* ---------- chuỗi ngày, ngày nghỉ, quà ----------
     Một ngày được tính khi học đủ 20 phút hoặc xong cả hành trình. Cứ 5 ngày xong trọn thì để dành một ngày nghỉ (nhiều nhất hai);
     lỡ một ngày thì ngày nghỉ tự dùng, chuỗi không đứt. */
  const GIFTS = [[3, 'tea'], [7, 'sky'], [14, 'jade'], [30, 't101'], [60, 'sun']];
  const good = (r) => !!r && (r[0] >= KEEP_S || r[1] === 1);
  function streak() {
    const days = Object.keys(D.h).map(Number).sort((a, b) => a - b), T = today(), off = new Set(); let st = 0, rest = 0, all = 0, top = D.best || 0;
    for (let d = days.length ? days[0] : T; d <= T; d++) {
      const r = D.h[d];
      if (r && r[1]) { all++; if (all % REST_EVERY === 0) rest = Math.min(REST_MAX, rest + 1); }
      if (good(r)) { st++; top = Math.max(top, st); } else if (d < T) { if (st && rest) { rest--; off.add(d); } else st = 0; }
    }
    return { st, rest, all, best: top, off };
  }
  const unlocked = (id) => { const g = GIFTS.find((x) => x[1] === id); return !g || Math.max(D.best, streak().best) >= g[0]; };
  const giftDays = (id) => (GIFTS.find((x) => x[1] === id) || [0])[0];

  /* ---------- trang Hành trình ---------- */
  let CARDS = null, cP = null;
  const cards = () => cP || (cP = fetch(K.dataUrl('data/day.json')).then((r) => { if (!r.ok) throw new Error('day'); return r.json(); }).then((d) => { CARDS = d; }).catch(() => { cP = null; }));
  const mins = (s) => Math.floor(s / 60), pc = (p) => (isDone(p) ? 1 : Math.min(.97, (D.s[p[0]] || 0) / (p[1] * 60)));
  const hillY = (u) => 74 - 56 * u ** 1.5;
  function hill() {
    const n = D.p.length, u = (i) => .09 + i * (.82 / Math.max(1, n - 1)), cur = next(), done = D.p.filter(isDone).length / n;
    const pts = Array.from({ length: 41 }, (_, i) => `${i * 2.5},${hillY(i / 40).toFixed(2)}`).join(' ');
    return `<div class="ab-sky dy-sky" style="--sun:${done.toFixed(2)}" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="0,100 ${pts} 100,100"/><polyline points="${pts}"/></svg>
      ${D.p.map((p, i) => `<span class="dy-node zh no-tone${isDone(p) ? ' on' : p === cur ? ' now' : ''}" style="--x:${(u(i) * 100).toFixed(1)}%;--y:${hillY(u(i)).toFixed(1)}%">${GAME[p[0]][0]}</span>`).join('')}</div>`;
  }
  const DAY7 = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  function week(S) {
    const T = today(), mon = T - (new Date().getDay() + 6) % 7;
    return `<ol class="dy-week">${DAY7.map((n, i) => {
      const d = mon + i, r = D.h[d], c = r && r[1] ? 'full' : good(r) ? 'on' : S.off.has(d) ? 'off' : '', say = c === 'full' ? 'xong cả hành trình' : c === 'on' ? 'đủ 20 phút' : c === 'off' ? 'ngày nghỉ' : d > T ? 'chưa tới' : r ? `${mins(r[0])} phút` : 'chưa học';
      return `<li class="${c}${d === T ? ' now' : ''}"><span>${n}</span><i aria-label="${say}">${c === 'full' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>' : c === 'off' ? '休' : r ? mins(r[0]) : ''}</i></li>`;
    }).join('')}</ol>`;
  }
  function streakCard(S) {
    const g = GIFTS.find(([n]) => S.best < n), r = D.h[today()], lack = Math.ceil((KEEP_S - (r ? r[0] : 0)) / 60);
    return `<section class="card pg-card dy-st"><h2>Chuỗi ngày học</h2><p class="dy-big"><b>${S.st}</b> ngày${S.best > S.st ? `<small>Dài nhất ${S.best}</small>` : ''}</p>${week(S)}
      <p>${good(r) ? 'Hôm nay đã giữ được chuỗi.' : `Học thêm ${lack} phút là ${S.st ? 'giữ được chuỗi' : 'có ngày đầu tiên'}.`}</p>
      <p class="note">${S.rest ? `Bạn đang có ${S.rest} ngày nghỉ, lỡ một ngày thì chuỗi vẫn còn.` : `Xong trọn ${REST_EVERY - S.all % REST_EVERY} hành trình nữa thì được một ngày nghỉ.`}</p>
      ${g ? `<a class="dy-gift" href="#/sync"><span class="gm-lives lf-${g[1]}"><i class="on">${K.icon(g[1])}</i></span><span><b>Biểu tượng mạng ${K.iconName(g[1])}</b><small>Mở khi chuỗi đạt ${g[0]} ngày, còn ${g[0] - S.st} ngày</small></span></a>` : ''}</section>`;
  }
  const card = (c) => `<p class="dy-zh zh no-tone">${esc(c[0])}</p><p class="py-line">${esc(c[1])}</p><p>${esc(c[2])}</p><div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(c[3])}</div><div class="py-line">${esc(c[4])}</div><div class="note">${esc(c[5])}</div></div>${K.sayBtn(c[3])}</div>`;
  function cardBox(S) {
    if (!CARDS) return '<h2>Thẻ thành ngữ</h2><p class="note">Đang tải…</p>';
    const N = CARDS.length, n = Math.min(S.all, N), today1 = !!(D.h[today()] || [])[1];
    return `<h2>Thẻ thành ngữ</h2>${today1 ? card(CARDS[(S.all - 1) % N]) : `<p>Xong hành trình hôm nay thì mở thẻ ${S.all < N ? `số ${S.all + 1}` : 'kế tiếp'}: một câu người Đài Loan hay dùng, có nghĩa và ví dụ.</p>`}
      ${n > (today1 ? 1 : 0) ? `<details class="gm-how"><summary>Bộ thẻ của bạn ${n}/${N}</summary><div class="gm-review">${CARDS.slice(0, n).map((c) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh no-tone">${esc(c[0])}</div><div class="py-line">${esc(c[1])}</div><div class="note">${esc(c[2])}</div></div>${K.sayBtn(c[0])}</div>`).join('')}</div></details>` : ''}`;
  }
  function row(p) {
    const [g, m, lv, w] = p, ok = isDone(p), s = D.s[g] || 0, cur = p === next(), hint = g === 'again' || g === 'exam' || g === 'level';
    return `<li class="${ok ? 'ok' : cur ? 'now' : ''}"><button class="dy-go" type="button" data-g="${g}"><span class="dy-ic zh no-tone">${GAME[g][0]}</span><span class="dy-t"><b>${nameOf(g)}${lv && g !== 'nums' ? ' ' + K.lvTag(lv) : ''}</b><small>${esc(w)}</small></span>
      <span class="dy-m">${ok ? '<svg viewBox="0 0 24 24" role="img" aria-label="Đã xong"><path d="M5 13l4 4L19 7"/></svg>' : hint ? `<span>~${m} phút</span>` : `<span>${s >= 60 ? `<b>${mins(s)}</b>/` : ''}${m} phút</span>`}</span><span class="dy-bar"><i style="--x:${(pc(p) * 100).toFixed(0)}%"></i></span></button>
      ${ok || /^(level|again)$/.test(g) || s >= 60 ? '' : `<button class="dy-sw" type="button" data-sw="${g}" aria-label="${g === 'exam' ? 'Hôm nay không thi thử' : `Đổi chặng ${nameOf(g)}`}">${g === 'exam' ? 'Bỏ' : 'Đổi'}</button>`}</li>`;
  }
  function swap(g) {
    if (g === 'exam') { D.x = 1; rebuild(); return; }
    const E = K.level(), i = D.p.findIndex((p) => p[0] === g), not = D.p.map((p) => p[0]), k = ['l', 'r', 'w'].find((x) => POOL[x].includes(g)) || 'w';
    // đi vòng trong nhóm để bấm nhiều lần thì gặp đủ các trò; hết nhóm thì sang nhóm từ và chữ
    const P = POOL[k], ring = P.slice(P.indexOf(g) + 1).concat(P.slice(0, Math.max(0, P.indexOf(g)))), to = ring.find((x) => !not.includes(x)) || best('w', not) || best('r', not);
    if (!to) return;
    D.p[i] = stage(to, D.p[i][1], E, K.weak(E)); D.pv++; D.pt = Date.now();
  }
  function view() {
    roll(); check(); cards().then(() => { const el = $('#dy-card'); if (el && !el.dataset.on) { el.dataset.on = 1; el.innerHTML = cardBox(streak()); } });
    const S = streak(), n = next(), done = D.p.filter(isDone).length, sec = Math.max(sum(D.s), (D.h[today()] || [0])[0]), open = new Set($$('.pg-day details[open]').map((x) => x.id)), fresh = !$('.pg-day');
    app.innerHTML = `${K.back('#/', 'Trò chơi')}<div class="pg pg-day${n ? '' : ' won'}">
      <section class="card dy-top"><div class="ab-now"><h1>${n ? 'Hành trình hôm nay' : 'Xong hành trình hôm nay'}</h1><p>${sec >= 60 ? `Đã học <b>${mins(sec)} phút</b>, xong <b>${done}/${D.p.length}</b> chặng.` : `${D.p.length} chặng, khoảng ${sum(D.p.map((p) => p[1]))} phút.`}</p></div>${hill()}
        ${n ? `<button class="btn primary" id="dy-next" type="button">${sec >= 60 || done ? 'Đi tiếp' : 'Bắt đầu'}: ${nameOf(n[0])}</button>` : '<p>Hẹn gặp lại ngày mai. Muốn học thêm thì chọn chặng nào cũng được.</p>'}</section>
      <section class="card dy-list"><h2>Các chặng</h2><ol>${D.p.map(row).join('')}</ol>
        <div class="dy-len"><span id="dy-l">Mỗi ngày</span><div class="gm-picks" role="group" aria-labelledby="dy-l">${[[30, '30 phút'], [60, '1 giờ'], [120, '2 giờ']].map(([v, t]) => `<button class="gm-pick${D.min === v ? ' on' : ''}" type="button" data-min="${v}" aria-pressed="${D.min === v}">${t}</button>`).join('')}</div></div>
        <details class="gm-how" id="dy-how"><summary>Cách chọn chặng và tính giờ</summary><p class="note gm-note">Mỗi ngày web chọn chặng mới theo điểm Nghe, Đọc, câu trả lời gần đây và phần yếu trong Kỳ thi TOCFL. Phần yếu hơn được nhiều phút hơn. Cấp luyện cao hơn cấp hiện tại một bậc, vào trò rồi vẫn đổi được. Chủ nhật có thi thử nếu bạn học từ 1 giờ trở lên. Giờ chỉ chạy khi bạn đang trong ván, trong truyện hoặc trong phòng thi; để yên 90 giây thì đồng hồ dừng. Đi chặng nào trước cũng được.</p></details></section>
      ${streakCard(S)}<section class="card pg-card" id="dy-card"${CARDS ? ' data-on="1"' : ''}>${cardBox(S)}</section></div>`;
    open.forEach((id) => { const d = id && document.getElementById(id); if (d) d.open = true; });
    if (fresh) window.scrollTo(0, 0);
    if (n) $('#dy-next').addEventListener('click', () => go(next()));
    $('.dy-list').addEventListener('click', (e) => {
      const a = e.target.closest('[data-g]'), b = e.target.closest('[data-sw]'), c = e.target.closest('[data-min]');
      if (a) { K.sfx('tap'); go(D.p.find((p) => p[0] === a.dataset.g)); return; }
      if (b) { K.sfx('tap'); const i = $$('.dy-list li').indexOf(b.parentElement); swap(b.dataset.sw); keep(); K.saveG(); view(); const f = $$('.dy-list li')[i]; if (f) (f.querySelector('.dy-sw') || f.querySelector('.dy-go')).focus({ preventScroll: true }); return; }
      if (c && +c.dataset.min !== D.min) { K.sfx('tap'); D.min = +c.dataset.min; rebuild(); keep(); K.saveG(); view(); $(`[data-min="${D.min}"]`).focus({ preventScroll: true }); }
    });
  }

  /* ---------- nối với sảnh, màn kết quả, đồng bộ ---------- */
  const desc = () => { roll(); const n = next(), S = streak(); return !n ? `Hôm nay đã xong, chuỗi ${S.st} ngày` : `Chặng kế: ${nameOf(n[0])}, ${n[1]} phút`; };
  const badge = () => { roll(); const d = D.p.filter(isDone).length; return full() ? 'Xong hôm nay' : `${d}/${D.p.length} chặng`; };
  // sau một ván: ván này thuộc chặng nào, đã đủ chưa, đường sang chặng kế
  function after(box) {
    check(); if (!on || !box || K.duel()) return;
    const g = location.hash.replace(/^#\/?/, '').split('/')[0], p = D.p.find((x) => x[0] === g), a = $('a.gm-go2', box); if (!p || !a) return;
    const n = next(), ok = isDone(p);
    a.insertAdjacentHTML('beforebegin', `<p class="note dy-in">${!n ? 'Bạn đã xong hành trình hôm nay.' : ok ? `Chặng ${nameOf(g)} đã xong.` : g === 'again' || g === 'level' ? `Chặng ${nameOf(g)} chưa xong.` : `Chặng ${nameOf(g)}: ${mins(D.s[g] || 0)}/${p[1]} phút.`}</p>`);
    a.textContent = ok && n ? `Chặng kế: ${nameOf(n[0])}` : 'Về Hành trình'; a.href = '#/day';
    if (ok && n) a.addEventListener('click', (e) => { e.preventDefault(); go(n); });
  }
  const out = () => ({ min: D.min, d: D.d, pv: D.pv, pt: D.pt, p: D.p, s: Object.fromEntries(Object.entries(D.s).map(([k, v]) => [k, Math.round(v)])), ok: D.ok, x: D.x, h: D.h, g: D.g, best: D.best });
  function merge(R) {
    if (!R || typeof R !== 'object') return;
    const top = (o, m) => Object.entries(m || {}).forEach(([k, v]) => { if (typeof v === 'number' && v > (o[k] || 0)) o[k] = v; });
    Object.entries(R.h || {}).forEach(([d, r]) => { if (Array.isArray(r)) { const l = D.h[d] || [0, 0]; D.h[d] = [Math.max(l[0], +r[0] || 0), l[1] || r[1] ? 1 : 0]; } });
    top(D.g, R.g); D.best = Math.max(D.best, +R.best || 0);
    if (R.d !== today() || !Array.isArray(R.p) || !R.p.every((p) => Array.isArray(p) && GAME[p[0]])) return;
    roll();
    // lộ trình hôm nay: bản đã chỉnh nhiều lần hơn thắng, bằng nhau thì bản lập trước thắng
    if (R.p.length && (R.pv > D.pv || (R.pv === D.pv && R.pt < D.pt))) { D.p = R.p; D.pv = R.pv; D.pt = R.pt; D.x = R.x || 0; if (SIZE[R.min]) D.min = R.min; }
    top(D.s, R.s); top(D.ok, R.ok);
  }
  setInterval(tick, 1000); addEventListener('pagehide', () => { if (D.d === today()) keep(); });
  return { view, desc, badge, after, out, merge, unlocked, giftDays, open: () => { roll(); return !full(); }, begun: () => { roll(); return D.p.some(isDone) || sum(D.s) >= 60; } };
};

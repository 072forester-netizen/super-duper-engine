/* Giả lập nhiều người thi bài thích ứng (games/cat.js) với kho câu thật: node tools/sim-cat.js
   In: sức thật → điểm trung bình, độ lệch, số câu, tỉ lệ xếp đúng cấp, tỉ lệ câu gặp lại ở lần thi 2 tới 6 khi thi liền nhau. Người thi giả đúng sai theo đúng mô hình
   trong cat.js, nên kết quả chỉ nói phần tính và kho câu có ổn không, KHÔNG nói điểm có khớp thi thật. */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), J = (f) => JSON.parse(fs.readFileSync(path.join(root, 'games/data', f), 'utf8'));
require(path.join(root, 'games/cat.js'));
const src = fs.readFileSync(path.join(root, 'games/games.js'), 'utf8'), nums = (t) => JSON.parse('[' + t + ']');
const CV = nums(src.match(/CV_HARD = \[([^\]]+)\]/)[1]), hard = { l: CV.concat(665), r: nums(src.match(/r: \[(0, 325[^\]]+)\]/)[1]) };
const cut = { l: [355, 435, 480, 555, 600, 655].map((v) => [v]), r: [355, 450, 490, 570, 610, 690].map((v) => [v]) };
const E = J('exam.json'), C = J('conv.json').units, F = J('fill.json').fpass, T = ['', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'C2+'];
const own = (L, s) => L.map((u) => ({ g: 'x', id: u.id, lv: u.lv, n: u.q.length, p: u.p === 'p6' ? 'rp' : s + u.p[1] }));
const pool = { l: own(E.la, 'l').concat(C.map((u) => ({ g: 'conv', id: u.id, lv: u.lv, n: u.q.length, p: u.k === 'p' ? 'cp' : 'cd' }))), r: own([].concat(E.ra, E.rb, E.rc), 'r').concat(F.map((p) => ({ g: 'fill', id: p.id, lv: Math.min(6, T.indexOf(p.lv)), n: Math.min(5, p.q.length), p: 'fp' }))) };
const cat = globalThis.Cat({ hard, cut }), RUNS = +process.argv[2] || 150, guess = (p) => (/^(l\d|r[123])$/.test(p) ? .33 : p === 'r4' ? .17 : .22);
const lvOf = (k, s) => cut[k].filter((c) => s >= c[0]).length;
let bad = 0;
const only = process.argv[3];   // l hoặc r: chỉ một phần
for (const k of ['l', 'r']) { const c = {}; pool[k].forEach((u) => { const o = c[u.p] = c[u.p] || [0, 0, 0, 0, 0, 0]; o[u.lv - 1] += u.n; }); console.log(k === 'l' ? 'Kho Nghe' : 'Kho Đọc', 'số câu A1–C2:', Object.entries(c).map(([p, v]) => p + ' ' + v.join('/')).join(' · ')); }
for (const k of ['l', 'r'].filter((x) => !only || x === only)) {
  console.log(k === 'l' ? 'NGHE' : 'ĐỌC');
  for (const th of [300, 380, 440, 480, 520, 560, 600, 640, 690]) {
    let sum = 0, sq = 0, n = 0, ok = 0, near = 0, rep = [], tot = [], sh = {}, lo = 99, hi = 0;
    for (let r = 0; r < RUNS; r++) {
      const seen = new Set();
      for (let g = 0; g < 6; g++) {
        const done = [], rows = [];
        while (!cat.enough(rows)) { const u = cat.next(k, pool[k], done, rows, (id) => (seen.has(id) ? 1 : 0)); if (!u) { bad++; break; } done.push(u); for (let i = 0; i < u.n; i++) { const c = guess(u.p); rows.push([hard[k][u.lv], Math.random() < cat.prob(hard[k][u.lv], c, th) ? 1 : 0, c]); } }
        if (g) { tot[g] = (tot[g] || 0) + rows.length; rep[g] = (rep[g] || 0) + done.filter((u) => seen.has(u.id)).reduce((a, u) => a + u.n, 0); done.forEach((u) => seen.add(u.id)); continue; }
        done.forEach((u) => { seen.add(u.id); sh[u.p] = (sh[u.p] || 0) + u.n; });
        const s = cat.score(k, rows); sum += s.s; sq += (s.s - th) ** 2; n += s.n; lo = Math.min(lo, s.n); hi = Math.max(hi, s.n); if (s.lv === lvOf(k, th)) ok++; if (Math.abs(s.lv - lvOf(k, th)) <= 1) near++;
      }
    }
    console.log(`  sức ${th} (${T[lvOf(k, th)] || 'dưới A1'}): điểm ${Math.round(sum / RUNS)}, lệch ${Math.round(Math.sqrt(sq / RUNS))}, ${(n / RUNS).toFixed(1)} câu (${lo}–${hi}), đúng cấp ${Math.round(ok / RUNS * 100)}%, lệch tối đa một cấp ${Math.round(near / RUNS * 100)}%, gặp lại lần 2–6: ${rep.slice(1).map((v, i) => Math.round(v / tot[i + 1] * 100)).join('/')}% · ${Object.entries(sh).sort().map(([p, v]) => p + ' ' + Math.round(v / n * 100)).join(', ')}`);
  }
}
if (bad) { console.log('HẾT CÂU ' + bad + ' lần'); process.exit(1); }

/* =====================================================================
   適 Bài thi thích ứng của Kỳ thi TOCFL (2.42.0; ForesterX 2026-12-29 chọn "Chỉ bài thi thích ứng")
   Mọi kỳ thi Nghe, Đọc năm 2027 ở Đài Loan là bài thích ứng (tocfl.edu.tw/tocfl/index.php/test/cat/list/2): không chọn Band, máy chọn câu kế theo
   câu vừa làm, khoảng 35 câu mỗi phần (25 tới 40), không quay lại sửa, thang 700. Tệp này chỉ có phần tính: ước sức, chọn bài kế, lúc nào thì dừng.
   Phòng thi và màn kết quả dùng chung với đề theo Band ở games/exam.js. Không đụng tới trang nên thử được bằng Node (tools/sim-cat.js).
   Một bài (unit) = { g, id, lv 1–6, n: số câu, p: phần }. Một câu đã làm = [độ khó, đúng 1 | sai 0, xác suất đoán mò trúng].
   ===================================================================== */
(typeof window === 'undefined' ? globalThis : window).Cat = (K) => {
  'use strict';
  const { hard, cut } = K;
  const MIN = 25, ABOUT = 35, MAX = 40, SD_OK = 24;   // đề thật dừng trong khoảng 25–40 câu, khi đã đủ chắc
  const START = 430, MID = 440, WIDE = 150, SLOPE = 50;
  // phần nào chiếm nhiều nhất bao nhiêu của đề, để không ra toàn một dạng câu
  const SHARE = { l1: .15, l2: .2, l3: .25, cd: .6, cp: .4, r1: .25, r2: .25, r3: .2, r4: .15, r5: .25, fp: .34, rp: .7 };
  const prob = (b, c, t) => c + (1 - c) / (1 + Math.exp((b - t) / SLOPE));
  /* Sức làm bài trên thang 700: trung bình có trọng số của mọi mức sức, mức nào giải thích được các câu đúng sai thì nặng hơn. Trả về [điểm, sai số]. */
  function est(rows) {
    let w = 0, m = 0, v = 0; const P = [];
    for (let t = 100; t <= 860; t += 5) { let q = -((t - MID) ** 2) / (2 * WIDE ** 2); for (const [b, ok, c] of rows) { const p = prob(b, c, t); q += Math.log(ok ? p : 1 - p); } P.push([t, q]); }
    const top = Math.max(...P.map((p) => p[1])); P.forEach((p) => { p[1] = Math.exp(p[1] - top); w += p[1]; m += p[0] * p[1]; }); m /= w; P.forEach(([t, p]) => { v += (t - m) ** 2 * p; });
    return [m, Math.sqrt(v / w)];
  }
  /* Bài kế: gần sức nhất, chưa ra trong đề này, lâu chưa gặp (old(id) từ 0 = chưa gặp tới 1 = vừa gặp hôm nay), không lặp mãi một dạng */
  function next(k, units, done, rows, old, rnd = Math.random) {
    const N = rows.length, aim = N ? Math.max(hard[k][1], Math.min(hard[k][6], est(rows)[0])) : START, used = new Set(done.map((u) => u.g + u.id)), part = {}; let best = null, low = 1e9;
    done.forEach((u) => { part[u.p] = (part[u.p] || 0) + u.n; });
    for (const u of units) {
      if (used.has(u.g + u.id) || N + u.n > MAX) continue;
      const over = ((part[u.p] || 0) + u.n) / Math.max(18, N + u.n) - SHARE[u.p];
      const c = Math.abs(hard[k][u.lv] - aim) + rnd() * 24 + old(u.id) * 70 + Math.max(0, over) * 300 + (N < 4 && u.n > 2 ? 60 : 0);   // mấy câu đầu còn dò sức nên chưa ra bài dài
      if (c < low) { low = c; best = u; }
    }
    return best;
  }
  const enough = (rows) => rows.length >= MAX - 2 || (rows.length >= MIN && est(rows)[1] <= SD_OK);
  /* Điểm: làm ít hơn 25 câu thì tính theo tỉ lệ số câu, như quy chế phần Đọc của đề thật */
  function score(k, rows) {
    const n = rows.length, right = rows.filter((r) => r[1]).length, [t, sd] = est(rows), s = right ? Math.max(100, Math.min(700, Math.round(t * Math.min(1, n / MIN)))) : 100;
    return { s, sd: Math.max(10, Math.round(sd / 5) * 5), right, n, lv: cut[k].filter((c) => s >= c[0]).length, short: n < MIN };
  }
  // điểm ước sau từng câu, để vẽ đường thi
  const path = (rows) => rows.map((r, i) => Math.round(est(rows.slice(0, i + 1))[0]));
  return { MIN, ABOUT, MAX, est, next, enough, score, path, prob };
};

#!/usr/bin/env node
/* Kiểm tra thiết kế trước khi phát hành (DESIGN.md §8). Chạy: node tools/lint-design.js
   Báo lỗi nếu có cỡ chữ, bo góc, khoảng cách nằm ngoài luật, hoặc style viết thẳng trong code. */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/games.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/lobby.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/play.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/motion.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/pages.css'), 'utf8') + '\n' + '\n' + fs.readFileSync(path.join(root, 'games/desk.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/talk.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/exam.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/day.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/mic.css'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'games/hinh.css'), 'utf8');
const errs = [];
// cỡ chữ cố định (px) chỉ được dùng cho ký hiệu / logo, không cho chữ đọc
const FS_OK = ['html', '.tabbar', '.top-actions', '.go', '.sheet-x', '.empty .big', '.pk-seal', '.tabbar .ic', '.brand', '.credit', '.txt-', '.secnav'];
const RAD_OK = new Set(['0', '50%', '999px', '2px', 'var(--r-s)', 'var(--r-m)', 'var(--r-l)', 'var(--radius)', 'inherit']);
const SP_OK = new Set([0, 1, 2, 4, 8, 12, 16, 24, 32, 40, 44, 48, 56, 64, 68, 80, 96]); // số lớn: chừa chỗ cho thanh tab, mũi tên
css.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => {
  sel = sel.trim().split('\n').pop();
  const line = css.slice(0, css.indexOf(m)).split('\n').length;
  for (const d of body.split(';')) {
    const [prop, ...rest] = d.split(':'); if (!rest.length) continue;
    const p = prop.trim(), v = rest.join(':').trim();
    if (p === 'font-size' && /\dpx/.test(v) && !FS_OK.some((x) => sel.includes(x))) errs.push(`css:${line} ${sel} → font-size ${v} (dùng var(--fs-*) / var(--zh-*))`);
    if (p.startsWith('border') && p.endsWith('radius') && !v.split(/\s+/).every((x) => RAD_OK.has(x))) errs.push(`css:${line} ${sel} → border-radius ${v} (8 · 12 · 16 · 999)`);
    if (/^(margin|padding|gap|row-gap|column-gap)/.test(p)) {
      for (const mm of v.matchAll(/(?<![\w.-])(\d+)px/g)) if (!SP_OK.has(+mm[1])) errs.push(`css:${line} ${sel} → ${p} ${v} (thang 4 · 8 · 12 · 16 · 24 · 32)`);
    }
  }
  return m;
});
for (const f of ['js/app.js', 'js/reward.js', 'games/games.js', 'games/lobby.js', 'games/audio.js', 'games/talk.js', 'games/cat.js', 'games/exam.js', 'games/day.js', 'games/mic.js', 'games/hinh.js']) {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  src.split('\n').forEach((l, i) => {
    for (const mm of l.matchAll(/style="([^"]*)"/g)) {
      const v = mm[1];
      if (v.includes('${') || v.startsWith('--') || v === 'display:none') continue; // giá trị động / trạng thái ẩn
      errs.push(`${f}:${i + 1} style="${v}" (thêm class theo DESIGN.md)`);
    }
  });
}
// Trang trò chơi (DESIGN.md §9): màu khối và bóng chỉ lấy từ biến --k-* / --g-*; không viết mã màu thẳng trong luật riêng
{
  const g = fs.readFileSync(path.join(root, 'games/games.css'), 'utf8');
  const tokEnd = g.indexOf('}', g.indexOf('body.gm {'));
  g.slice(tokEnd).replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => {
    sel = sel.trim().split('\n').pop();
    for (const d of body.split(';')) {
      const [prop, ...rest] = d.split(':'); if (!rest.length) continue;
      const pp = prop.trim(), v = rest.join(':');
      if ((pp === 'background' || pp === 'box-shadow') && /linear-gradient\([^)]*#|box-shadow/.test(pp === 'background' ? v : 'box-shadow' + v.replace(/rgba?\([^)]*\)|var\([^)]*\)/g, '')) && /#[0-9a-f]{3,6}/i.test(v.replace(/var\([^)]*\)/g, '')) && !/radial-gradient/.test(v))
        errs.push(`games.css ${sel} → ${pp} có mã màu thẳng (dùng biến --k-* / --g-*)`);
    }
    return m;
  });
}
// /choi đánh số bản riêng: index.html, GAME_SITE.ver và choi/sw.js phải cùng một số
{
  const h = fs.readFileSync(path.join(root, 'choi/index.html'), 'utf8'), v = (/const V = '([\d.]+)'/.exec(fs.readFileSync(path.join(root, 'choi/sw.js'), 'utf8')) || [])[1];
  for (const m of h.matchAll(/(?:\?v=|ver: ')([\d.]+)/g)) if (m[1] !== v) errs.push(`choi/index.html số bản ${m[1]} khác choi/sw.js ${v}`);
}
// truyện Giao tiếp đã tách phải khớp story.js
try { require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'split-story.js'), '--check']); } catch (e) { errs.push(String(e.stdout || e.message).trim()); }
if (errs.length) { console.log(errs.join('\n')); console.log(`\n${errs.length} chỗ lệch luật thiết kế.`); process.exit(1); }
console.log('Thiết kế: không có chỗ lệch luật.');

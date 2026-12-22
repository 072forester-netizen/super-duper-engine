#!/usr/bin/env node
/* Tách truyện Giao tiếp để web mở nhanh. Chạy sau mỗi lần thay games/world/story.js: node tools/split-story.js
   Vào: games/world/story.js (sinh bởi tools/world, web không tải tệp này).
   Ra:  games/world/index.js      mục lục: thế giới, nhân vật, luật chọn câu, và khung rút gọn của từng chương (đủ để vẽ trang Phố)
        games/world/c/<chương>.js  nội dung một chương, chỉ tải khi mở chương đó
        games/world/c/list.json    mã nội dung từng chương; choi/sw.js dựa vào đây để chỉ tải lại chương đã đổi
   --check: chỉ báo lỗi nếu các tệp đã tách không khớp story.js. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const dir = path.join(__dirname, '..', 'games', 'world'), out = path.join(dir, 'c');
const src = fs.readFileSync(path.join(dir, 'story.js'), 'utf8'), cut = src.indexOf('window.storyAt =');
if (cut < 0 || !src.includes('window.STORY =')) throw new Error('story.js đổi cấu trúc: không thấy window.STORY rồi tới window.storyAt');
const box = {}; box.window = box; vm.createContext(box); vm.runInContext(src.slice(0, cut), box);

// khung rút gọn: đúng những phần mà talk.js và AGAIN đọc ở các chương chưa mở (ai có mặt, giờ, nơi, kết, cờ)
const slim = (n) => {
  const x = {}; for (const f of ['who', 'at', 'pl', 'bg', 'end']) if (n[f] !== undefined) x[f] = f === 'end' ? 1 : n[f];
  if (n.pre) x.pre = n.pre.map((p) => ({ who: p.who }));
  const set = (n.o || []).filter((o) => o.set).map((o) => ({ set: o.set })); if (set.length) x.o = set;
  return x;
};
const files = {}, list = {}, stub = {};
for (const [k, c] of Object.entries(box.STORY)) {
  const body = `window.STORY[${JSON.stringify(k)}] = ${JSON.stringify(c)};\n`, h = crypto.createHash('sha256').update(body).digest('hex').slice(0, 10);
  files[`c/${k}.js`] = body; list[k] = h;
  stub[k] = { h, start: c.start, nodes: Object.fromEntries(Object.entries(c.nodes).map(([i, n]) => [i, slim(n)])) };
}
files['c/list.json'] = JSON.stringify(list) + '\n';
files['index.js'] = `/* Sinh bởi tools/split-story.js từ story.js, đừng sửa tay. Chương có h là chưa tải nội dung. */\nwindow.STORY = ${JSON.stringify(stub)};\n${src.slice(cut)}`;

const read = (f) => { try { return fs.readFileSync(path.join(dir, f), 'utf8'); } catch (e) { return null; } };
const old = fs.existsSync(out) ? fs.readdirSync(out).map((f) => 'c/' + f).filter((f) => !(f in files)) : [];
if (process.argv.includes('--check')) {
  const bad = Object.keys(files).filter((f) => read(f) !== files[f]).concat(old);
  if (bad.length) { console.log(`Truyện đã tách không khớp story.js (${bad.length} tệp). Chạy: node tools/split-story.js`); process.exit(1); }
} else {
  fs.mkdirSync(out, { recursive: true });
  const ch = Object.keys(files).filter((f) => read(f) !== files[f]); ch.forEach((f) => fs.writeFileSync(path.join(dir, f), files[f])); old.forEach((f) => fs.unlinkSync(path.join(dir, f)));
  console.log(`${Object.keys(list).length} chương; ghi ${ch.length} tệp, bỏ ${old.length} tệp cũ`);
}

/* Web trò chơi /choi 2.0: mở nhanh và chơi khi mất mạng. Tách với sw.js của web học, kho lưu tên 'choi-…'.
   File có ?v=số bản không bao giờ đổi nội dung → lấy ngay từ máy. Trang HTML hỏi mạng trước (tối đa 3 giây) để luôn thấy bản mới.
   Phát hành bản mới: đổi V ở đây, ?v= trong index.html và GAME_SITE.ver (tools/lint-design.js kiểm cho khớp). */
const V = '2.48.0', CACHE = 'choi-v' + V, Q = '?v=' + V;
const CORE = ['./', 'logo.svg' + Q, 'manifest.webmanifest', 'icon-192.png',
  ...['css/fonts.css', 'css/style.css', 'css/reward.css', 'js/reward.js', 'js/native.js', 'js/flip.js',
    'games/games.css', 'games/scenes.css', 'games/lobby.css', 'games/play.css', 'games/motion.css', 'games/pages.css', 'games/desk.css', 'games/view.js', 'games/emblem.js', 'games/motion.js', 'games/lobby.js', 'games/scene.js', 'games/audio.js', 'games/cat.js', 'games/exam.js', 'games/exam.css', 'games/day.js', 'games/day.css', 'games/mic.js', 'games/mic.css', 'games/hinh.js', 'games/hinh.css', 'games/games.js', 'games/talk.js', 'games/talk.css',
    'games/data/games.json', 'games/data/talk.json', 'games/data/bujian.json', 'games/data/drill.json', 'games/data/chain.json', 'games/data/conv.json', 'games/data/lobby.json', 'games/data/day.json'].map((f) => '../' + f + Q),
  ...['NotoSerifTC-500-a', 'NotoSerifTC-700-a', 'BeVietnamPro-400', 'BeVietnamPro-600', 'BeVietnamPro-700', 'Saira-600', 'Saira-600-vi'].map((f) => `../fonts/${f}.woff2`)];
// phần nặng (truyện Giao tiếp, từ C1–C2+, nét chữ, chữ hiếm): tải sau, thiếu cũng không chặn cài đặt
const LATER = ['../games/world/index.js' + Q, '../games/data/fill.json' + Q, '../games/data/exam.json' + Q, '../games/data/words-c.json' + Q, '../games/data/parts-words.json' + Q, '../games/data/hinh.json' + Q, '../fonts/NotoSerifTC-500-b.woff2', '../fonts/NotoSerifTC-500-c.woff2', '../fonts/NotoSerifTC-700-b.woff2'];

// truyện Giao tiếp: mỗi chương một tệp, đánh dấu bằng mã nội dung (?h=), giữ qua các bản nên bản mới chỉ tải chương đã đổi
const STORE = 'choi-truyen', CH = '../games/world/c/';
async function stories() {
  const c = await caches.open(CACHE), u = CH + 'list.json' + Q; if (!(await c.match(u))) await c.add(u);
  const r = await c.match(u), s = await caches.open(STORE), want = Object.entries(await r.json()).map(([k, h]) => new URL(`${CH}${k}.js?h=${h}`, location.href).href), have = new Set((await s.keys()).map((x) => x.url));
  for (const u of have) if (!want.includes(u)) await s.delete(u);
  const todo = want.filter((u) => !have.has(u)); // ba tệp một lượt, nhường đường cho người đang chơi
  await Promise.all([0, 1, 2].map(async () => { while (todo.length) await s.add(todo.shift()).catch(() => {}); }));
}
// nét chữ của Ghép bộ thủ: 64 tệp, giữ qua các bản; số ?net= khớp NET_V trong games/games.js, đổi dữ liệu nét thì tăng cả hai
const NET = 'choi-net', NV = 1, netUrl = (i) => new URL(`../games/data/strokes/${i}.json?net=${NV}`, location.href).href;
async function strokes() {
  const s = await caches.open(NET), have = new Set((await s.keys()).map((x) => x.url)), want = Array.from({ length: 64 }, (_, i) => netUrl(i));
  for (const u of have) if (!want.includes(u)) await s.delete(u);
  const todo = want.filter((u) => !have.has(u));
  await Promise.all([0, 1].map(async () => { while (todo.length) await s.add(todo.shift()).catch(() => {}); }));
}
// tải nền phần còn thiếu; đóng trang giữa chừng thì lần mở sau (trang gửi 'fill') tải tiếp chỗ dở
let filling = null;
const fill = () => filling || (filling = (async () => {
  const c = await caches.open(CACHE);
  await Promise.all(LATER.map(async (u) => { if (!(await c.match(u))) await c.add(u).catch(() => {}); }));
  await stories().catch(() => {});
  await strokes().catch(() => {});
})().finally(() => { filling = null; }));
self.addEventListener('message', (e) => { if (e.data === 'fill') e.waitUntil(fill()); });

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('choi-') && k !== CACHE && k !== STORE && k !== NET) await caches.delete(k);
  await self.clients.claim();
  fill(); // không chờ: trang được dùng ngay
})()));

const wait = (ms) => new Promise((r, no) => setTimeout(() => no(new Error('chậm')), ms));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // xếp hạng, đồng bộ: luôn đi thẳng ra mạng
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (e.request.mode === 'navigate') {
      const net = fetch(e.request).then((r) => { if (r.ok) c.put('./', r.clone()); return r; });
      try { return await Promise.race([net, wait(3000)]); } catch (x) { return (await c.match('./')) || net; }
    }
    if (u.pathname.includes('/games/world/c/') && u.searchParams.has('h')) {
      const s = await caches.open(STORE), key = u.origin + u.pathname + '?h=' + u.searchParams.get('h'), had = await s.match(key); if (had) return had;
      const r = await fetch(e.request); if (r.status === 200) s.put(key, r.clone()); return r;
    }
    if (u.pathname.includes('/games/data/strokes/')) {
      const s = await caches.open(NET), had = await s.match(e.request); if (had) return had;
      const r = await fetch(e.request); if (r.status === 200) s.put(e.request, r.clone()); return r;
    }
    const hit = await c.match(e.request); if (hit) return hit;
    const r = await fetch(e.request);
    if (r.status === 200 && (u.search === Q || /\.woff2$/.test(u.pathname))) c.put(e.request, r.clone());
    return r;
  })());
});

/* Web trò chơi /choi 2.0: mở nhanh và chơi khi mất mạng. Tách với sw.js của web học, kho lưu tên 'choi-…'.
   File có ?v=số bản không bao giờ đổi nội dung → lấy ngay từ máy. Trang HTML hỏi mạng trước (tối đa 3 giây) để luôn thấy bản mới.
   Phát hành bản mới: đổi V ở đây, ?v= trong index.html và GAME_SITE.ver (tools/lint-design.js kiểm cho khớp). */
const V = '2.15.0', CACHE = 'choi-v' + V, Q = '?v=' + V;
const CORE = ['./', 'logo.svg' + Q, 'manifest.webmanifest', 'icon-192.png',
  ...['css/fonts.css', 'css/style.css', 'css/reward.css', 'js/reward.js', 'js/native.js', 'js/flip.js',
    'games/games.css', 'games/scenes.css', 'games/lobby.css', 'games/play.css', 'games/motion.css', 'games/pages.css', 'games/desk.css', 'games/view.js', 'games/emblem.js', 'games/motion.js', 'games/lobby.js', 'games/scene.js', 'games/audio.js', 'games/games.js', 'games/talk.js', 'games/talk.css',
    'games/data/games.json', 'games/data/talk.json', 'games/data/bujian.json', 'games/data/drill.json', 'games/data/chain.json', 'games/data/conv.json', 'games/data/lobby.json'].map((f) => '../' + f + Q),
  ...['NotoSerifTC-500-a', 'NotoSerifTC-700-a', 'BeVietnamPro-400', 'BeVietnamPro-600', 'BeVietnamPro-700', 'Saira-600', 'Saira-600-vi'].map((f) => `../fonts/${f}.woff2`)];
// phần nặng (truyện Giao tiếp, từ C1–C2+, nét chữ, chữ hiếm): tải sau, thiếu cũng không chặn cài đặt
const LATER = ['../games/world/story.js' + Q, '../games/data/words-c.json' + Q, '../games/data/strokes.json' + Q, '../fonts/NotoSerifTC-500-b.woff2', '../fonts/NotoSerifTC-700-b.woff2'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('choi-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
  const c = await caches.open(CACHE);
  Promise.all(LATER.map((u) => c.add(u).catch(() => {})));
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
    const hit = await c.match(e.request); if (hit) return hit;
    const r = await fetch(e.request);
    if (r.status === 200 && (u.search === Q || /\.woff2$/.test(u.pathname))) c.put(e.request, r.clone());
    return r;
  })());
});

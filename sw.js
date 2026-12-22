/* Cho web chạy khi mất mạng: lấy bản mới từ mạng nếu được, không thì dùng bản đã lưu. */
const CACHE = 'tocfl-v5.17.0';
const FILES = [
  './', 'index.html', 'css/style.css', 'css/fonts.css', 'fonts/NotoSerifTC-500-a.woff2', 'fonts/NotoSerifTC-700-a.woff2', 'fonts/BeVietnamPro-400.woff2', 'fonts/BeVietnamPro-600.woff2', 'fonts/BeVietnamPro-700.woff2', 'css/reward.css', 'js/reward.js', 'img/bg-day.svg', 'img/bg-night.svg', 'js/hanzi.js', 'js/app.js', 'js/native.js', 'js/flip.js', 'manifest.webmanifest', 'manifest-nha.webmanifest', 'icon.svg', 'img/icon-nha.svg', 'img/icon-nha-180.png', 'img/icon-nha-192.png', 'img/icon-nha-512.png', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png',
  'data/vocab.json', 'data/writing.json', 'data/listening.json', 'data/schedule.json', 'data/tracker.json',
  'data/extra_words.json', 'data/grammar.json', 'data/tbcl.json', 'data/conjunctions.json', 'data/tbcl_vi.json', 'data/reading.json', 'data/textbook.json',
  'games/', 'games/index.html', 'games/games.css', 'games/scenes.css', 'games/games.js', 'games/emblem.js', 'games/lobby.js', 'games/lobby.css', 'games/data/lobby.json', 'fonts/Saira-600.woff2', 'fonts/Saira-600-vi.woff2', 'games/data/games.json', 'games/data/talk.json', 'games/data/bujian.json', 'games/data/drill.json',
  'choi/', 'choi/index.html', 'choi/manifest.webmanifest', 'choi/logo.svg', 'choi/icon-192.png',
  'canh/', 'canh/index.html', 'canh/canh.css', 'canh/canh.js', 'canh/models.js', 'canh/vendor/three.module.min.js', 'canh/data/world.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});

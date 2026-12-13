/* Cho web chạy khi mất mạng: lấy bản mới từ mạng nếu được, không thì dùng bản đã lưu. */
const CACHE = 'tocfl-v2.8.0';
const FILES = [
  './', 'index.html', 'css/style.css', 'img/bg-day.svg', 'img/bg-night.svg', 'img/paper-day.svg', 'img/paper-night.svg', 'fonts/BeVietnamPro-400.woff2', 'fonts/BeVietnamPro-600.woff2', 'fonts/BeVietnamPro-700.woff2', 'fonts/NotoSerifTC-500.woff2', 'js/hanzi.js', 'js/app.js', 'manifest.webmanifest', 'icon.svg',
  'data/vocab.json', 'data/writing.json', 'data/listening.json', 'data/schedule.json', 'data/tracker.json',
  'data/extra_words.json', 'data/grammar.json', 'data/chat_log.json', 'data/tbcl.json', 'data/conjunctions.json', 'data/tbcl_vi.json', 'data/reading.json', 'data/textbook.json'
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
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});

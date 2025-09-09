const CACHE = 'dice-machine-v1';
const ASSETS = [
  './',
  './index.html',
  './Flit_1.mp4',
  './Flit_2.mp4',
  './Flit_3.mp4',
  './Flit_4.mp4',
  './Flit_5.mp4',
  './Flit_6.mp4'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).catch(() => null)
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(req).then((res) => res || fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match('./index.html')))
    );
  }
});

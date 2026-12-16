// 有網路時拿最新版，沒網路時用上次存下來的。
const CACHE = 'italy2030-v11';
const FILES = ['./', 'style.css', 'art.js', 'thumbs.js', 'data.js', 'lang-en.js', 'lang-it.js', 'i18n.js', 'app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('italy2030-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const { origin, hostname } = new URL(e.request.url);
  if (origin !== self.location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(hostname)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: origin === self.location.origin }).then(r => r || Response.error())));
});

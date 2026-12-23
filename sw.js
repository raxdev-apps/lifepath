/* Life Path · service worker – igra deluje brez interneta.
   Ob vsaki novi izdaji povečaj CACHE, da igralci dobijo novo različico. */
const CACHE = 'lifepath-v2.0.4';
const FILES = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// najprej predpomnilnik (hitro in brez interneta), nato omrežje
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  /* RAXDEV Cloud in katalog vedno iz omrežja (brez povezave aplikacija teče naprej brez prijave) */
  { const p = new URL(e.request.url).pathname; if (p.startsWith('/assets/') || p === '/catalog.json') return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});

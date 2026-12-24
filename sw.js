/* Sürüm değişince eski önbellek silinir */
const V = 'neustadt-v3', CORE = ['./', 'index.html', 'content.js', 'extra.js', 'exam.js', 'world.js', 'people.js', 'game.js', 'learn.js', 'vendor/three.min.js', 'manifest.json', 'icon-192.png', 'models/anim.json', 'models/anim.bin'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('neustadt-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return; const own = u.origin === location.origin, big = own && /\/(models|vendor)\//.test(u.pathname) || /fonts\.g/.test(u.host); if (!own && !big) return;
  const put = r => { if (r.ok) { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); } return r; };
  e.respondWith(big ? caches.match(e.request).then(r => r || fetch(e.request).then(put)) : fetch(e.request).then(put).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

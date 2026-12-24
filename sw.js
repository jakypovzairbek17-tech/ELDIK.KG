// Тармак биринчи: жаңы версия дайыма келет, интернет жок кезде акыркы бет ачылат
const CACHE = 'eldik-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (new URL(e.request.url).pathname === '/ELDIK.KG/' && res.ok) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put('/ELDIK.KG/', copy)));
      }
      return res;
    }).catch(() => caches.match('/ELDIK.KG/').then(r => r || Response.error()))
  );
});

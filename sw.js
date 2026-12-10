/* Service worker : permet d'installer l'app et de l'ouvrir même avec un réseau faible */
const VERSION = 'af-v9';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'api.js', 'config.js', 'manifest.webmanifest',
  'logo.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Données Supabase et cartes : toujours en direct
  if (url.hostname.endsWith('supabase.co') || url.hostname.includes('nominatim')) return;
  // Fichiers de l'application : réseau d'abord (mises à jour immédiates), sinon copie locale
  if (url.origin === location.origin) {
    e.respondWith(fetch(req.mode === 'navigate' ? req : new Request(req, { cache: 'no-cache' })).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
      return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  // Bibliothèques et polices externes : copie locale d'abord
  if (/jsdelivr|googleapis|gstatic/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); return r;
    })));
  }
});

// Cache sederhana: setelah dibuka sekali online, game jalan tanpa internet.
const V = 'warung-achel-v1', F = ['./', 'index.html', 'game.js', 'manifest.webmanifest', 'ikon.svg', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== V).map((n) => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))); });

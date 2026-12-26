const CACHE = 'cep-hesabim-pwa-v1';
const ASSETS = [
  './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.open(CACHE).then(cache => cache.match('./index.html')))
    );
    return;
  }
  const allowed = ASSETS.some(path => new URL(path, self.registration.scope).href === request.url);
  if (allowed) event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
});

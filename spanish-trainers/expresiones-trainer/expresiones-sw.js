const CACHE_NAME = 'expresiones-trainer-v1';
const CORE_ASSETS = ['./', './index.html', './expresiones.webmanifest', './favicon.svg'];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
    return Promise.all(CORE_ASSETS.map(function (a) { return cache.add(a).catch(function () { }); }));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Table sync calls (other origin) and the shared token file must always go to the network and never be cached.
  if (url.origin !== self.location.origin || url.pathname.endsWith('/style-large.js')) return;
  const put = function (response) {
    if (response && response.ok) { const clone = response.clone(); caches.open(CACHE_NAME).then(function (c) { c.put(event.request, clone); }); }
    return response;
  };
  if (event.request.mode === 'navigate') {   // a new build of the page is picked up as soon as the network is reachable
    event.respondWith(fetch(event.request).then(put).catch(function () {
      return caches.match(event.request).then(function (c) { return c || caches.match('./index.html') || caches.match('./'); });
    }));
    return;
  }
  event.respondWith(caches.match(event.request).then(function (cached) {
    return cached || fetch(event.request).then(put);
  }));
});

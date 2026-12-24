// CodeLab — internetsiz ishlash uchun kesh.
// Fayllarni yangilaganingda VERSION ni o'zgartir (v1 -> v2), shunda eski kesh tozalanadi.
var VERSION = 'codelab-v5';
var FILES = [
  './',
  'index.html',
  'kurs.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'skulpt/skulpt.min.js',
  'skulpt/skulpt-stdlib.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Sahifaning o'zi va ustozning darslari (kurs.js): avval internetdan (yangisi darhol ko'rinsin), bo'lmasa keshdan.
  if (req.mode === 'navigate' || /\.html$|\/$|kurs\.js$/.test(new URL(req.url).pathname)) {
    // no-cache: brauzer xotirasidagi eski nusxa emas, serverdagi eng yangisi olinadi.
    e.respondWith(fetch(req.mode === 'navigate' ? req : new Request(req, { cache: 'no-cache' })).then(function (res) {
      var copy = res.clone();
      caches.open(VERSION).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('index.html'); });
    }));
    return;
  }

  // Qolgan fayllar (Python dvigateli, belgilar): avval keshdan — internet sarflanmaydi.
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(VERSION).then(function (c) { c.put(req, copy); });
      return res;
    });
  }));
});

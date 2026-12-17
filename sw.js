/* QAFR 100 — offline cache */
var CACHE = 'qafr100-v2';
var ASSETS = [
  './', './index.html', './three.min.js', './game.js',
  './manifest.webmanifest', './icon.svg',
  './terrain_grass_dirt.jpg', './terrain_sand_soil.jpg', './terrain_asphalt.jpg',
  './terrain_cobblestone.jpg', './wall_aged_brick.jpg', './wall_stucco.jpg',
  './roof_corrugated.jpg', './floor_wood_plank.jpg', './prop_wood_crate.jpg',
  './prop_container.jpg', './prop_camo.jpg', './surface_reinforced_concrete.jpg', './rock_gray.jpg'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(function (r) {
    return r || fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match('./index.html'); });
  }));
});

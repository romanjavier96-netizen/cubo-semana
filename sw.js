/* Caché para usar sin internet */
var CACHE = "cubo-semana-v3";
var FILES = ["./", "index.html", "oferta.html", "config.js", "css/styles.css", "js/banks.js", "js/fechas.js", "js/engine.js", "js/skills.js", "js/campana-cubo.js", "js/campana.js", "js/app.js", "js/oferta.js", "manifest.webmanifest", "cube.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { if (r && r.ok) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); } return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});

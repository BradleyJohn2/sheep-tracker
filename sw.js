const CACHE_NAME = "sheep-tracker-v16.1";
// The farm map's code and photo tiles are kept in their own cache, so they survive app updates
// and the map still shows in the paddock without signal.
const MAP_CACHE = "sheep-tracker-map";
const MAP_MAX = 3000;   // about 60-90 MB of photo tiles at most
const MAP_HOSTS = ["unpkg.com", "maps.six.nsw.gov.au", "server.arcgisonline.com"];
const urlsToCache = [
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-180.png"
];

self.addEventListener("install", event => {
  // cache: 'reload' skips the browser's own HTTP cache, so a new version never installs a stale index.html
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache.map(u => new Request(u, {cache: "reload"}))))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k !== MAP_CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

let mapPuts = 0;
async function mapTrim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAP_MAX; i++) await cache.delete(keys[i]);   // oldest first
}
async function mapFetch(req) {
  const cache = await caches.open(MAP_CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok) {
    cache.put(req, res.clone());
    if (++mapPuts % 100 === 0) mapTrim(cache);
  }
  return res;
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method === "GET") {
    let host = "";
    try { host = new URL(req.url).hostname; } catch (e) {}
    if (MAP_HOSTS.includes(host)) { event.respondWith(mapFetch(req)); return; }
  }
  event.respondWith(
    caches.match(req).then(response => response || fetch(req))
  );
});

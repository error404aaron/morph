/* MORPH service worker: precache the app shell, serve cache-first, update in the background. */
const VERSION = 'e780233e1ee5';
// v2 caches carry their own prefix: v1 and a v2 preview can share an origin (CacheStorage is per
// origin, not per scope) without one deleting the other's offline copy.
const PREFIX = 'morph-v2-';
const CACHE = `${PREFIX}${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-INu9oB2E.css","./assets/index-buL_iWCQ.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys.map(async (k) => {
            if (k === CACHE) return;
            if (k.startsWith(PREFIX)) return caches.delete(k); // older v2 build at any scope
            // A v1 cache ('morph-<version>') is removed only when it served this same scope, i.e.
            // when this build replaced v1 at its own address; a v1 app elsewhere on the origin keeps its copy.
            if (k.startsWith('morph-')) {
              const hit = await (await caches.open(k)).match(self.registration.scope);
              if (hit) return caches.delete(k);
            }
          }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Look only in this build's own cache, never in another MORPH build's on the same origin.
  const own = (r) => caches.open(CACHE).then((c) => c.match(r, { ignoreSearch: true }));
  if (req.mode === 'navigate') {
    // app shell: cached index first so the app opens offline
    event.respondWith(own('./').then((hit) => hit || fetch(req)).catch(() => own('./')));
    return;
  }
  event.respondWith(own(req).then((hit) => hit || fetch(req)));
});

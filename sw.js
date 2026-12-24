/* MORPH v8 service worker: precache the app shell, serve cache-first, update in the background. */
const VERSION = '0a8d045eb18a';
// Each MORPH build family keeps its own cache prefix: v1, the v2-v7 previews and the main address can share an origin
// (CacheStorage is per origin, not per scope) without one deleting another's offline copy.
const PREFIX = 'morph-main-';
const CACHE = `${PREFIX}${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/debug-kYvli51P.js","./assets/index-BAtJz5el.css","./assets/index-DuYuQVKZ.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./manifest.webmanifest"];
const SCOPE = new URL(self.registration.scope).pathname; // e.g. /morph/v7/

self.addEventListener('install', (event) => {
  event.waitUntil(
    // cache: 'reload' skips the browser's HTTP cache, so a page that replaces another build at the same address
    // (GitHub Pages lets browsers keep files for 10 minutes) can never precache the page it replaces.
    caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys.map(async (k) => {
            if (k === CACHE) return;
            if (k.startsWith(PREFIX)) return caches.delete(k); // an older build of this family
            // Another MORPH build's cache is removed only when it served this very scope, i.e. when this
            // build replaced it at its own address. Builds at other addresses keep their offline copies.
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
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  // Look only in this build's own cache, never in another MORPH build's on the same origin.
  const own = (r) => caches.open(CACHE).then((c) => c.match(r, { ignoreSearch: true }));
  if (req.mode === 'navigate') {
    // Answer only this app's own page. Any other address under the scope goes to the network, so this
    // worker can never put its page on an address that belongs to something else (the v1 defect).
    if (url.pathname !== SCOPE && url.pathname !== SCOPE + 'index.html') return;
    event.respondWith(own('./').then((hit) => hit || fetch(req)).catch(() => own('./')));
    return;
  }
  event.respondWith(own(req).then((hit) => hit || fetch(req)));
});

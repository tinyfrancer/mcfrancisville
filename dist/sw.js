// The installed app's offline copy (V1's S3). The build writes in the list of what it made and a
// version from their contents (`src/precache.ts`); `npm run dev` never registers this.
//
// Installing keeps the whole shell (the page, its hashed chunks, the manifest, the icons and the
// launch screens), so the first launch with no signal works, not just the second. The page itself
// is network first: a new deploy is always picked up when there is signal, and the last one that
// loaded still opens when there is none (cache-first would serve a stale build until a second
// launch, which is confusing to someone who was told "it's updated"). Hashed chunks never change
// under their names, so they come from the cache. Each version has a cache of its own, and the
// old ones go as a new worker takes over, so last month's bundles don't pile up on her phone.
const PRECACHE = ["/","/assets/index--HJwtu0S.js","/fonts/baloo-2-OFL.txt","/fonts/baloo-2-latin-600-normal.woff2","/fonts/baloo-2-latin-700-normal.woff2","/fonts/chewy-LICENSE.txt","/fonts/chewy-title.woff2","/fonts/nunito-OFL.txt","/fonts/nunito-latin-600-normal.woff2","/fonts/nunito-latin-800-normal.woff2","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/manifest.webmanifest","/splash/1125x2436.png","/splash/1170x2532.png","/splash/1179x2556.png","/splash/1206x2622.png","/splash/1242x2688.png","/splash/1284x2778.png","/splash/1290x2796.png","/splash/1320x2868.png","/splash/750x1334.png","/splash/828x1792.png"];
const VERSION = "300618091c07";
const PREFIX = 'mcfrancisville-';
const CACHE = PREFIX + VERSION;
// A server may say its answers vary by `Origin` (Vite's preview does), which a module script's
// request carries and the precache's doesn't: what's kept is the same file either way.
const ANY = { ignoreVary: true };

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        // One file at a time, so one that fails can't stop the rest (or the worker) installing.
        Promise.all(
          PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

/** Keeps a good response in this version's cache, under `key` (the request, or `/`). */
function keep(key, response) {
  if (response.ok) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(key, copy));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Anything a server answers (a cloud save, V1's S2) is never kept or served from here.
  if (url.pathname.startsWith('/api/')) return;
  if (request.mode === 'navigate') {
    const page = url.pathname === '/' || url.pathname === '/index.html';
    event.respondWith(
      fetch(request)
        .then((response) => (page ? keep('/', response) : response))
        .catch(() =>
          caches
            .match(request, { ignoreSearch: true, ignoreVary: true })
            .then((hit) => hit ?? caches.match('/', ANY))
            .then((hit) => hit ?? Response.error()),
        ),
    );
    return;
  }
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches
        .match(request, ANY)
        .then((hit) => hit ?? fetch(request).then((response) => keep(request, response))),
    );
    return;
  }
  event.respondWith(
    fetch(request)
      .then((response) => keep(request, response))
      .catch(() => caches.match(request, ANY).then((hit) => hit ?? Response.error())),
  );
});

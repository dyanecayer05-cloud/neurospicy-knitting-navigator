// Where Was I? Neurospicy Knitting Navigator — service worker v0.4.1
// Network-first for the app itself so updates land on next open;
// cache is only an offline fallback.
const CACHE = "nkn-v0.4.1";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./assets/loopy.svg", "./assets/loopy-welcome.svg", "./assets/loopy-thinking.svg",
  "./assets/loopy-counting.svg", "./assets/loopy-rescue.svg",
  "./assets/loopy-park.svg", "./assets/loopy-finish.svg",
  "./icons/icon-192.svg", "./icons/icon-512.svg"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  const isApp = e.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/sw.js");

  if (isApp) {
    e.respondWith(
      fetch(e.request, { cache: "no-store" })
        .then(r => {
          const cp = r.clone();
          caches.open(CACHE).then(c => c.put("./index.html", cp)).catch(() => {});
          return r;
        })
        .catch(() => caches.match("./index.html").then(hit => hit || caches.match("./")))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        const cp = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, cp)).catch(() => {});
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

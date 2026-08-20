const VERSION = "romandev-v5";
const SHELL = [
  "/",
  "/offline.html",
  "/assets/css/tokens.css",
  "/assets/css/base.css",
  "/assets/css/layout.css",
  "/assets/css/components.css",
  "/assets/css/showcase.css",
  "/assets/css/motion.css",
  "/assets/css/responsive.css",
  "/assets/js/main.js",
  "/assets/js/util.js",
  "/assets/js/config.js",
  "/assets/js/icons.js",
  "/assets/js/boot.js",
  "/assets/js/nav.js",
  "/assets/js/render.js",
  "/assets/js/showcase.js",
  "/assets/js/contact.js",
  "/assets/js/scene.js",
  "/assets/js/consent.js",
  "/assets/js/easter.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy));
          return res;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("/offline.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => hit || fetch(request).then((res) => {
      if (res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(VERSION).then((cache) => cache.put(request, copy));
      }
      return res;
    }))
  );
});

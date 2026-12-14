const CACHE_NAME = "msmi-music-studio-v6";
const ASSETS = ["./", "./index.html", "./logo.svg", "./manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("archive.org") || e.request.url.includes("lrclib.net") || e.request.url.includes("itunes.apple.com")) {
    e.respondWith(fetch(e.request));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});

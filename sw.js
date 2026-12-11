// Simple offline cache for the site shell.
const CACHE = "dev-tools-v1";
const SHELL = ["/", "/index.html", "/manifest.json", "/favicon.svg"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});

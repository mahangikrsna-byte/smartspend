const CACHE = "smartspend-mxqrxgax";
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","theme-init.js","assets/index-D7T0W5RE.js","assets/pdf-B5hdmj_1.js","assets/read-4t617mGZ.js","assets/src-CesgUW7z.js","assets/index-CtwLLXN8.css","assets/manrope-cyrillic-wght-normal-Dvxsihut.woff2","assets/manrope-greek-wght-normal-DL7QRZyv.woff2","assets/manrope-latin-ext-wght-normal-Ch3YOpNY.woff2","assets/manrope-latin-wght-normal-DHIcAJRg.woff2","assets/manrope-vietnamese-wght-normal-usUDDRr7.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
const OCR = "ss-ocr-v1"; // the reading engines: fetched on the first scan, then kept across app updates
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== OCR).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // exchange rates go straight to the network
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put("index.html", copy)); return r; }).catch(() => caches.match("index.html")));
    return;
  }
  if (url.pathname.includes("/ocr/")) {
    e.respondWith(caches.open(OCR).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});

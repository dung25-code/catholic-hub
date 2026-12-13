// Catholic Hub – service worker: cho phép mở app khi không có mạng.
// Khi sửa nội dung web, hãy tăng số phiên bản bên dưới để người dùng nhận bản mới.
const VERSION = "catholic-hub-v21";
const SHELL = [
  "/", "/index.html", "/style.css", "/script.js", "/data.js", "/data-vn.js", "/chat-data.js", "/map-data.js", "/map.js", "/fx.css", "/fx.js", "/features.css", "/features.js", "/features-data.js",
  "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/favicon-32.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  // Ưu tiên mạng (luôn có bản mới), mất mạng thì dùng bản đã lưu
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("/index.html")))
  );
});

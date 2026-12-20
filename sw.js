/* Zorg Starter — service worker
   بيخلي الموقع يفتح بسرعة وبيشتغل أوفلاين.
   غيّر رقم النسخة (v1 → v2) كل مرة تعدّل الموقع عشان الزوار يشوفوا الجديد. */
const CACHE = "zorg-starter-v2";
const CORE = [
  "./", "index.html", "config.js", "manifest.webmanifest",
  "assets/css/style.css", "assets/js/app.js", "assets/js/qr.min.js",
  "assets/img/hero.webp", "assets/icons/icon-192.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isHTML) {
    // الشبكة الأول، والكاش لو النت وقع
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => cached))
  );
});

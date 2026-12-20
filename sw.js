/* Zorg Starter — service worker
   بيخلي الموقع يفتح بسرعة وبيشتغل أوفلاين.
   الطريقة: الشبكة الأول دايمًا (عشان أي تعديل يوصل فورًا للزوار)،
   والكاش بيشتغل بديل بس لو النت وقع.
   غيّر رقم النسخة (v1 → v2 …) لما تغيّر قائمة الملفات الأساسية. */
const CACHE = "zorg-starter-v9";
const CORE = [
  "./", "index.html", "config.js", "manifest.webmanifest",
  "assets/css/style.css", "assets/js/guard.js", "assets/js/app.js", "assets/js/qr.min.js",
  "assets/img/hero.webp", "assets/img/logo.png", "assets/icons/icon-192.png"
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
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // سيب أي حاجة من موقع تاني

  const isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");

  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((r) => (isHTML ? (r || caches.match("index.html")) : r)).then((r) => r || Response.error()))
  );
});

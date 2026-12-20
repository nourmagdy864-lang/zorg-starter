/* Zorg Starter — service worker
   بيخلي الموقع يفتح بسرعة وبيشتغل أوفلاين.
   - صفحات HTML: من الشبكة الأول (عشان أي تعديل يوصل فورًا)، ومن الكاش لو النت وقع.
   - ملفات ثابتة (CSS/JS/صور): من الكاش فورًا وبيتحدث في الخلفية.
   غيّر رقم النسخة (v1 → v2 …) لما تغيّر قائمة الملفات الأساسية. */
const CACHE = "zorg-starter-v3";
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
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // سيب أي حاجة من موقع تاني

  const isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");

  if (isHTML) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
    return;
  }

  // stale-while-revalidate
  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => null);
      return cached || network.then((res) => res || Response.error());
    })
  );
});

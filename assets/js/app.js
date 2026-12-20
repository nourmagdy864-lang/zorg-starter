/* ============================================================
   ZORG STARTER — app.js
   بيقرا config.js ويرسم الموقع منه. مش محتاج تعدّل هنا.
   ============================================================ */
(function () {
  "use strict";
  const C = window.ZORG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const brand = C.brand || {};

  /* ---------- الألوان ---------- */
  const colors = brand.colors || {};
  const root = document.documentElement.style;
  if (colors.bg) root.setProperty("--bg", colors.bg);
  if (colors.surface) root.setProperty("--surface", colors.surface);
  if (colors.text) root.setProperty("--text", colors.text);
  if (colors.muted) root.setProperty("--muted", colors.muted);
  if (colors.accent) root.setProperty("--accent", colors.accent);
  if (colors.accentText) root.setProperty("--accent-text", colors.accentText);

  /* ---------- نصوص بسيطة ---------- */
  const setText = (key, value) => $$(`[data-zorg="${key}"]`).forEach(el => { if (value != null) el.textContent = value; });
  setText("brandName", brand.name);
  setText("tagline", brand.tagline);
  setText("logoMark", brand.logoMark);
  setText("heroKicker", C.hero?.kicker);
  setText("heroSub", C.hero?.subtitle);
  setText("ctaPrimary", C.hero?.primaryCta?.label);
  setText("ctaSecondary", C.hero?.secondaryCta?.label);
  setText("deliveryNote", C.contact?.deliveryNote);
  setText("deliveryNoteSmall", C.contact?.deliveryNote);
  setText("aboutKicker", C.about?.kicker);
  setText("aboutTitle", C.about?.title);
  setText("aboutBody", C.about?.body);
  setText("menuKicker", C.menu?.kicker);
  setText("menuTitle", C.menu?.title);
  setText("menuNote", C.menu?.note);
  setText("galleryKicker", C.gallery?.kicker);
  setText("galleryTitle", C.gallery?.title);
  setText("qrTitle", C.qr?.title);
  setText("qrText", C.qr?.text);
  setText("copyNote", C.footer?.note);
  setText("credit", C.footer?.credit?.label);

  if (C.hero?.image) $("#heroImg").src = C.hero.image;
  if (C.about?.image) { $("#aboutImg").src = C.about.image; }

  /* ---------- عنوان الصفحة والوصف ---------- */
  if (brand.name) document.title = `${brand.name} — ${brand.tagline || ""}`.trim();

  /* ---------- الهيرو: سطر سطر ---------- */
  const heroTitle = $("#hero .hero-title");
  if (heroTitle && C.hero?.title) {
    heroTitle.innerHTML = C.hero.title.split("\n").map(line =>
      `<span class="line"><span>${escapeHtml(line)}</span></span>`).join("");
  }

  /* ---------- روابط الواتساب والتليفون ---------- */
  const wa = C.contact?.whatsapp ? `https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(C.contact.whatsappMessage || "")}` : "#contact";
  $$("[data-action='whatsapp']").forEach(a => { a.href = wa; a.target = "_blank"; a.rel = "noopener"; });
  const phoneLink = $("#phoneLink");
  if (phoneLink && C.contact?.phone) {
    phoneLink.href = `tel:${C.contact.phone}`;
    phoneLink.dir = "ltr";
    phoneLink.textContent = C.contact.phone;
  }
  const addr = $("#addressLink");
  if (addr && C.contact?.address) { addr.href = C.contact.mapUrl || "#"; addr.textContent = C.contact.address; }
  const credit = $("#creditLink");
  if (credit && C.footer?.credit?.url) credit.href = C.footer.credit.url;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- الشريط المتحرك ---------- */
  const ticker = $("#tickerTrack");
  if (ticker && Array.isArray(C.strip)) {
    const items = C.strip.concat(C.strip, C.strip, C.strip);
    ticker.innerHTML = items.map(t => `<span>${escapeHtml(t)}</span>`).join("");
  }

  /* ---------- نقاط "عننا" ---------- */
  const points = $("#aboutPoints");
  if (points && Array.isArray(C.about?.points)) {
    points.innerHTML = C.about.points.map((p, i) => `
      <li class="reveal">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.text)}</p></div>
      </li>`).join("");
  }

  /* ---------- المنيو ---------- */
  const tabs = $("#menuTabs");
  const panels = $("#menuPanels");
  const cats = C.menu?.categories || [];
  if (tabs && panels && cats.length) {
    tabs.innerHTML = cats.map((c, i) => `
      <button class="tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${escapeHtml(c.name)}</button>`).join("");

    panels.innerHTML = cats.map((c, i) => `
      <div class="menu-panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i === 0 ? "" : "hidden"}>
        <ul class="menu-list">
          ${c.items.map(it => `
            <li class="dish${it.image ? " has-img" : ""}">
              ${it.image ? `<img class="dish-thumb" src="${it.image}" alt="" loading="lazy" width="120" height="120">` : ""}
              <span class="dish-name">${escapeHtml(it.name)}${it.tag ? `<span class="dish-tag">${escapeHtml(it.tag)}</span>` : ""}</span>
              <span class="dish-desc">${escapeHtml(it.desc || "")}</span>
              <span class="dish-price">${fmt(it.price)}<small>ج.م</small></span>
            </li>`).join("")}
        </ul>
      </div>`).join("");

    const tabEls = $$(".tab", tabs);
    const select = (idx) => {
      tabEls.forEach((t, i) => { t.setAttribute("aria-selected", String(i === idx)); t.tabIndex = i === idx ? 0 : -1; });
      cats.forEach((c, i) => { $("#panel-" + c.id).hidden = i !== idx; });
    };
    tabEls.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0;
        if (!dir) return;
        const next = (i + dir + tabEls.length) % tabEls.length;
        tabEls[next].focus(); select(next);
      });
    });
  }

  /* ---------- المعرض ---------- */
  const grid = $("#galleryGrid");
  if (grid && Array.isArray(C.gallery?.images)) {
    grid.innerHTML = C.gallery.images.map((img, i) => `
      <figure data-src="${img.src}"${(i === C.gallery.images.length - 1 && C.gallery.images.length % 2 === 1) ? ' class="wide"' : ""}>
        <img src="${img.src}" alt="${escapeHtml(img.alt || "")}" loading="lazy" width="800" height="800">
        <figcaption>${escapeHtml(img.alt || "")}</figcaption>
      </figure>`).join("");
    const lb = $("#lightbox"), lbImg = $("#lbImg");
    grid.addEventListener("click", (e) => {
      const fig = e.target.closest("figure");
      if (!fig || !lb) return;
      lbImg.src = fig.dataset.src;
      lbImg.alt = fig.querySelector("img")?.alt || "";
      if (typeof lb.showModal === "function") lb.showModal();
    });
    $("#lbClose")?.addEventListener("click", () => lb.close());
    lb?.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  }

  /* ---------- آراء ---------- */
  const rv = $("#reviewGrid");
  if (rv && Array.isArray(C.reviews)) {
    rv.innerHTML = C.reviews.map(r => `
      <blockquote class="review reveal">
        <p>${escapeHtml(r.text)}</p>
        <footer><strong>${escapeHtml(r.name)}</strong><span>${escapeHtml(r.meta || "")}</span></footer>
      </blockquote>`).join("");
  }

  /* ---------- سوشيال ---------- */
  const socials = $("#socials");
  if (socials) {
    const icons = {
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-1.1.05-1.7.24-2.1.4-.5.2-.9.44-1.3.84-.4.4-.64.8-.84 1.3-.16.4-.35 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.07 3.3c.05 1.1.24 1.7.4 2.1.2.5.44.9.84 1.3.4.4.8.64 1.3.84.4.16 1 .35 2.1.4 1.2.07 1.6.07 4.7.07s3.5 0 4.7-.07c1.1-.05 1.7-.24 2.1-.4.5-.2.9-.44 1.3-.84.4-.4.64-.8.84-1.3.16-.4.35-1 .4-2.1.07-1.2.07-1.6.07-3.3s0-2.1-.07-3.3c-.05-1.1-.24-1.7-.4-2.1-.2-.5-.44-.9-.84-1.3-.4-.4-.8-.64-1.3-.84-.4-.16-1-.35-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-3a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/></svg>',
      facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.8.2-1.4 1.4-1.4h1.6V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.1H7.8v2.9h2.5V21h3.2Z"/></svg>'
    };
    socials.innerHTML = ["instagram", "facebook"].filter(k => C.contact?.[k]).map(k =>
      `<a href="${C.contact[k]}" target="_blank" rel="noopener" aria-label="${k}">${icons[k]}</a>`).join("");
  }

  /* ---------- المواعيد + مفتوح/مقفول ---------- */
  const hoursEl = $("#hoursList");
  if (hoursEl && Array.isArray(C.hours)) {
    hoursEl.innerHTML = C.hours.map(h => `<span>${escapeHtml(h.label)}: ${to12(h.open)} — ${to12(h.close)}</span>`).join("");
  }
  updateStatus();
  setInterval(updateStatus, 60 * 1000);

  function updateStatus() {
    const el = $("#openStatus");
    if (!el || !Array.isArray(C.hours)) return;
    const now = new Date();
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    let open = false;
    for (const h of C.hours) {
      if (!h.days || !h.days.includes(day)) continue;
      const o = toMin(h.open), c = toMin(h.close);
      if (c > o ? (mins >= o && mins < c) : (mins >= o || mins < c)) { open = true; break; }
    }
    el.dataset.state = open ? "open" : "closed";
    el.querySelector(".status-text").textContent = open ? "مفتوح دلوقتي" : "مقفول دلوقتي";
  }

  /* ---------- كود QR ---------- */
  const qrBox = $("#qrCanvas");
  if (qrBox && typeof window.qrcode === "function") {
    const target = (C.qr && C.qr.target) || location.origin + location.pathname;
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(target);
      qr.make();
      qrBox.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      const svg = qrBox.querySelector("svg");
      if (svg) { svg.setAttribute("width", "100%"); svg.setAttribute("height", "100%"); }
    } catch (e) { /* لو الرابط طويل جدًا */ }
  }

  /* ---------- بيانات جوجل (SEO) ---------- */
  if (brand.name) {
    const ld = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: brand.name,
      description: C.hero?.subtitle || "",
      image: C.hero?.image ? new URL(C.hero.image, location.href).href : undefined,
      telephone: C.contact?.phone,
      address: { "@type": "PostalAddress", streetAddress: C.contact?.address || "", addressCountry: "EG" },
      servesCuisine: "Egyptian",
      priceRange: "$$",
      url: location.href,
      openingHours: (C.hours || []).map(h => `Mo-Su ${h.open}-${h.close}`)
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  /* ---------- الهيدر والقائمة ---------- */
  const header = $(".site-header");
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
    document.body.style.overflow = !open ? "hidden" : "";
  });
  $$("#nav a").forEach(a => a.addEventListener("click", () => {
    toggle?.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.style.overflow = "";
  }));

  /* ---------- ظهور العناصر ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- أدوات ---------- */
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function toMin(t) { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); }
  function to12(t) {
    const [h, m] = String(t).split(":").map(Number);
    const period = h >= 12 ? "م" : "ص";
    const hh = h % 12 === 0 ? 12 : h % 12;
    return `${hh}${m ? ":" + String(m).padStart(2, "0") : ""} ${period}`;
  }
  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- سيرفس وركر ---------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();

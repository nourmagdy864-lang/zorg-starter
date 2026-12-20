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
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Number(n).toLocaleString("en-US");

  /* ---------- الألوان ---------- */
  const colors = brand.colors || {};
  const root = document.documentElement.style;
  const map = { bg: "--bg", surface: "--surface", text: "--text", muted: "--muted", accent: "--accent", accentText: "--accent-text" };
  Object.keys(map).forEach(k => { if (colors[k]) root.setProperty(map[k], colors[k]); });
  /* نفس لون العلامة كـ r,g,b — الشفافيات في style.css بتقراه */
  const toRgb = (hex) => {
    const h = String(hex || "").trim().replace("#", "");
    const f = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
    const v = parseInt(f, 16);
    return isNaN(v) ? null : [(v >> 16) & 255, (v >> 8) & 255, v & 255].join(",");
  };
  if (colors.accent) { const rgb = toRgb(colors.accent); if (rgb) root.setProperty("--accent-rgb", rgb); }
  const theme = $('meta[name="theme-color"]');
  if (theme && colors.bg) theme.setAttribute("content", colors.bg);

  /* ---------- نصوص ---------- */
  const setText = (key, value) => { if (value == null) return; $$(`[data-zorg="${key}"]`).forEach(el => { el.textContent = value; }); };
  setText("brandName", brand.name);
  /* لو فيه وردمارك للعميل، بياخد مكان الأيقونة والنص */
  if (brand.logo) {
    $$(".mark").forEach(m => {
      const img = m.querySelector(".logo-img");
      if (!img) return;
      img.src = brand.logo; img.hidden = false; img.alt = brand.name || "";
      const svg = m.querySelector("svg");
      if (svg) { svg.setAttribute("hidden", ""); svg.style.display = "none"; }
      m.classList.add("has-logo");
    });
    $$(".bt strong").forEach(el => { el.hidden = true; });
  }
  setText("tagline", brand.tagline);
  setText("badge", C.contact?.badge);
  setText("heroKicker", C.hero?.kicker);
  setText("heroTitle", C.hero?.title);
  setText("heroTag", C.hero?.tag);
  setText("heroSub", C.hero?.subtitle);
  setText("heroNote", C.hero?.note);
  setText("ctaPrimary", C.hero?.primaryCta?.label);
  setText("ctaPrimary2", C.hero?.primaryCta?.label);
  setText("ctaSecondary", C.hero?.secondaryCta?.label);
  setText("aboutKicker", C.about?.kicker);
  setText("aboutTitle", C.about?.title);
  setText("aboutQuote", C.about?.quote);
  setText("aboutBody", C.about?.body);
  setText("aboutBadge", C.about?.imageBadge);
  setText("menuKicker", C.menu?.kicker);
  setText("menuTitle", C.menu?.title);
  setText("menuNote", C.menu?.note);
  setText("menuFoot", C.menu?.foot);
  setText("offersKicker", C.offers?.kicker);
  setText("offersTitle", C.offers?.title);
  setText("offersNote", C.offers?.note);
  setText("galleryKicker", C.gallery?.kicker);
  setText("galleryTitle", C.gallery?.title);
  setText("stepsKicker", C.steps?.kicker);
  setText("stepsTitle", C.steps?.title);
  setText("stepsNote", C.steps?.note);
  setText("placeKicker", C.place?.kicker);
  setText("placeTitle", C.place?.title);
  setText("placeNote", C.place?.note);
  setText("mapLabel", C.place?.mapLabel);
  setText("qrTitle", C.qr?.title);
  setText("qrText", C.qr?.text);
  setText("copyNote", C.footer?.note);
  setText("credit", C.footer?.credit?.label);

  /* ---------- الهيرو ---------- */
  if (C.hero?.image) { const hi = $("#heroImg"); if (hi) hi.src = C.hero.image; }
  if (C.hero?.imageWide) { const src = $("#heroImg")?.parentElement?.querySelector("source"); if (src) src.srcset = C.hero.imageWide; }
  if (C.about?.image) { const a = $("#aboutImg"); if (a) { a.src = C.about.image; if (C.about.imageAlt) a.alt = C.about.imageAlt; } }
  if (C.place?.image) { const p = $("#placeImg"); if (p) { p.src = C.place.image; if (C.place.imageAlt) p.alt = C.place.imageAlt; } }

  const chips = $("#heroChips");
  if (chips && Array.isArray(C.hero?.chips)) chips.innerHTML = C.hero.chips.map(t => `<li>${esc(t)}</li>`).join("");

  /* ---------- التايتل والوصف ---------- */
  if (brand.name) document.title = `${brand.name} — ${brand.tagline || ""}`.trim();

  /* ---------- حماية الديمو ----------
     لو الإعدادات لسه ديمو الكشك والموقع مش على رابط الديمو،
     كل أزرار الطلب والاتصال بتتقفل (التفاصيل في assets/js/guard.js). */
  const GUARD = window.ZORG_GUARD || { active: false };
  const lockLink = (a) => {
    if (!a) return a;
    a.setAttribute("href", "#");
    a.setAttribute("data-guard-blocked", "1");
    a.setAttribute("aria-disabled", "true");
    a.removeAttribute("target");
    return a;
  };
  const orderAttrs = GUARD.active ? 'data-guard-blocked="1" aria-disabled="true"' : 'target="_blank" rel="noopener"';

  /* ---------- واتساب وتليفون ---------- */
  const waBase = C.contact?.whatsapp ? `https://wa.me/${C.contact.whatsapp}` : "";
  const waMsg = (text) => waBase ? `${waBase}?text=${encodeURIComponent(text)}` : "#place";
  const waGeneral = waMsg(C.contact?.whatsappMessage || "");
  $$("[data-action='whatsapp']").forEach(a => {
    if (GUARD.active) { lockLink(a); return; }
    a.href = waGeneral; a.target = "_blank"; a.rel = "noopener";
  });

  const phoneLink = $("#phoneLink");
  if (phoneLink && C.contact?.phone) {
    if (GUARD.active) lockLink(phoneLink);
    else phoneLink.href = `tel:${C.contact.phone}`;
    phoneLink.innerHTML = `<bdi dir="ltr">${esc(C.contact.phoneDisplay || C.contact.phone)}</bdi>`;
  }
  const mapLink = $("#mapLink");
  if (mapLink) {
    if (C.contact?.mapUrl) mapLink.href = C.contact.mapUrl;
    else mapLink.remove();   // مطعم من غير عنوان معلن = مفيش زرار خريطة
  }
  const creditLink = $("#creditLink");
  if (creditLink && C.footer?.credit?.url) creditLink.href = C.footer.credit.url;
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- الشريط ---------- */
  const ticker = $("#tickerTrack");
  if (ticker && Array.isArray(C.strip) && C.strip.length) {
    const items = C.strip.concat(C.strip, C.strip, C.strip);
    ticker.innerHTML = items.map(t => `<span>${esc(t)}</span>`).join("");
  }

  /* ---------- نقاط عننا ---------- */
  const points = $("#aboutPoints");
  if (points && Array.isArray(C.about?.points)) {
    points.innerHTML = C.about.points.map((p, i) => `
      <li class="reveal">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
      </li>`).join("");
  }

  /* ---------- المنيو ---------- */
  const tabsEl = $("#menuTabs");
  const panelsEl = $("#menuPanels");
  const cats = C.menu?.categories || [];
  const sizeLabels = C.menu?.sizeLabels || ["صغير", "وسط", "لارج"];
  const orderTpl = C.menu?.orderTemplate || "عايز أطلب: {name} — {size} ({price} ج)";
  const orderHref = (name, size, price) => waMsg(
    orderTpl.replace("{name}", name).replace("{size}", size || "").replace("{price}", fmt(price))
  );
  const orderLink = (name, size, price) => (GUARD.active ? "#" : orderHref(name, size, price));

  if (tabsEl && panelsEl && cats.length) {
    tabsEl.innerHTML = cats.map((c, i) => `
      <button class="tab" role="tab" id="tab-${esc(c.id)}" aria-controls="panel-${esc(c.id)}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c.name)}</button>`).join("");

    panelsEl.innerHTML = cats.map((c, i) => {
      const labels = Array.isArray(c.sizeLabels) && c.sizeLabels.length ? c.sizeLabels : sizeLabels;
      const hasSizes = (c.items || []).some(it => Array.isArray(it.sizes) && it.sizes.length);
      const legend = hasSizes ? `
        <div class="legend" aria-hidden="true">
          <span>الصنف</span>
          ${labels.map(l => `<span>${esc(l)}</span>`).join("")}
        </div>` : "";
      const rows = (c.items || []).map(it => {
        const tag = it.tag ? `<span class="dish-tag">${esc(it.tag)}</span>` : "";
        const desc = it.desc ? `<span class="dish-desc">${esc(it.desc)}</span>` : "";
        if (Array.isArray(it.sizes) && it.sizes.length) {
          const sizes = it.sizes.map((p, si) => `
            <a class="sz" href="${orderLink(it.name, labels[si], p)}" ${orderAttrs}
               aria-label="اطلب ${esc(it.name)} ${esc(labels[si] || "")} بـ ${fmt(p)} جنيه" title="${esc(labels[si] || "")}">
              ${fmt(p)}<small>ج</small></a>`).join("");
          return `<li class="dish"><span class="dish-name">${esc(it.name)}${tag}</span>${sizes}${desc}</li>`;
        }
        return `<li class="dish">
          <span class="dish-name">${esc(it.name)}${tag}</span>
          <a class="dish-single" href="${orderLink(it.name, "", it.price)}" ${orderAttrs}
             aria-label="اطلب ${esc(it.name)} بـ ${fmt(it.price)} جنيه">${fmt(it.price)}<small>ج</small></a>${desc}</li>`;
      }).join("");
      return `<div class="menu-panel" role="tabpanel" id="panel-${esc(c.id)}" aria-labelledby="tab-${esc(c.id)}" ${i === 0 ? "" : "hidden"}>
        ${legend}<ul class="menu-list">${rows}</ul></div>`;
    }).join("");

    const tabEls = $$(".tab", tabsEl);
    const select = (idx) => {
      tabEls.forEach((t, i) => { t.setAttribute("aria-selected", String(i === idx)); t.tabIndex = i === idx ? 0 : -1; });
      cats.forEach((c, i) => { const p = document.getElementById("panel-" + c.id); if (p) p.hidden = i !== idx; });
    };
    tabEls.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const next = (i + dir + tabEls.length) % tabEls.length;
        tabEls[next].focus(); select(next);
      });
    });
  }

  /* ---------- العروض ---------- */
  const offerGrid = $("#offerGrid");
  if (offerGrid && Array.isArray(C.offers?.items)) {
    offerGrid.innerHTML = C.offers.items.map((o, i) => `
      <article class="offer reveal">
        <p class="ofk">${esc(o.kicker || "")}</p>
        <h3>${esc(o.title)}</h3>
        <div class="of-row">
          <p class="ofp">${fmt(o.price)}<i>جنيه</i></p>
          <a class="btn btn-ghost btn-sm ofbtn" href="${orderLink(o.title, "", o.price)}" ${orderAttrs}>اطلب</a>
        </div>
      </article>`).join("");
  }

  /* ---------- المعرض ---------- */
  const grid = $("#galleryGrid");
  if (grid && Array.isArray(C.gallery?.images)) {
    grid.innerHTML = C.gallery.images.map(img => `
      <figure data-src="${esc(img.src)}">
        <img src="${esc(img.src)}" alt="${esc(img.alt || "")}" loading="lazy" width="1000" height="1000">
        <figcaption>${esc(img.alt || "")}</figcaption>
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

  /* ---------- خطوات الطلب ---------- */
  const stepList = $("#stepList");
  if (stepList && Array.isArray(C.steps?.list)) {
    stepList.innerHTML = C.steps.list.map((s, i) => `
      <li class="reveal"><span class="n">${String(i + 1).padStart(2, "0")}</span>
      <div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("");
  }

  /* ---------- مكاننا ---------- */
  const addrEl = $("#placeAddress");
  if (addrEl) {
    const lines = Array.isArray(C.place?.lines) && C.place.lines.length ? C.place.lines : (C.contact?.address ? [C.contact.address] : []);
    addrEl.innerHTML = lines.map(l => `<span>${esc(l)}</span>`).join("<br>");
  }

  /* ---------- سوشيال ---------- */
  const socials = $("#socials");
  if (socials) {
    const icons = {
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-1.1.05-1.7.24-2.1.4-.5.2-.9.44-1.3.84-.4.4-.64.8-.84 1.3-.16.4-.35 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.07 3.3c.05 1.1.24 1.7.4 2.1.2.5.44.9.84 1.3.4.4.8.64 1.3.84.4.16 1 .35 2.1.4 1.2.07 1.6.07 4.7.07s3.5 0 4.7-.07c1.1-.05 1.7-.24 2.1-.4.5-.2.9-.44 1.3-.84.4-.4.64-.8.84-1.3.16-.4.35-1 .4-2.1.07-1.2.07-1.6.07-3.3s0-2.1-.07-3.3c-.05-1.1-.24-1.7-.4-2.1-.2-.5-.44-.9-.84-1.3-.4-.4-.8-.64-1.3-.84-.4-.16-1-.35-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-3a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/></svg>',
      facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.8.2-1.4 1.4-1.4h1.6V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.1H7.8v2.9h2.5V21h3.2Z"/></svg>'
    };
    socials.innerHTML = ["instagram", "facebook"].filter(k => C.contact?.[k]).map(k =>
      `<a href="${esc(C.contact[k])}" target="_blank" rel="noopener" aria-label="${k}">${icons[k]}</a>`).join("");
    if (!socials.innerHTML) socials.remove();
  }

  /* ---------- المواعيد + الحالة ---------- */
  const statusEl = $("#openStatus");
  const hasHours = Array.isArray(C.hours) && C.hours.length > 0;
  const toMin = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
  function updateStatus() {
    if (!statusEl) return;
    if (!hasHours) { statusEl.dataset.state = "static"; return; }
    const now = new Date();
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    let open = false;
    for (const h of C.hours) {
      if (!h.days || !h.days.includes(day)) continue;
      const o = toMin(h.open), c = toMin(h.close);
      if (c > o ? (mins >= o && mins < c) : (mins >= o || mins < c)) { open = true; break; }
    }
    statusEl.dataset.state = open ? "open" : "closed";
    const txt = statusEl.querySelector(".status-text");
    if (txt) txt.textContent = open ? "مفتوح دلوقتي" : "مقفول دلوقتي";
  }
  updateStatus();
  setInterval(updateStatus, 60 * 1000);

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
    } catch (e) { /* الرابط طويل جدًا */ }
  }

  /* ---------- بيانات جوجل (SEO) ---------- */
  if (brand.name) {
    /* العنوان بيتكتب بس لو العميل له عنوان معلن — مفيش مدينة متحطوطة بالافتراض */
    const postal = {};
    if (C.contact?.address) postal.streetAddress = C.contact.address;
    if (C.place?.city) postal.addressLocality = C.place.city;
    if (C.place?.country) postal.addressCountry = C.place.country;
    const ld = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: brand.name,
      description: C.hero?.subtitle || "",
      image: C.hero?.image ? new URL(C.hero.image, location.href).href : undefined,
      telephone: C.contact?.phone,
      servesCuisine: C.place?.cuisine,
      priceRange: "EGP",
      url: location.href,
      hasMenu: location.href + "#menu"
    };
    if (Object.keys(postal).length) ld.address = Object.assign({ "@type": "PostalAddress" }, postal);
    if (hasHours) ld.openingHours = C.hours.map(h => `${h.open}-${h.close}`);
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  /* ---------- الهيدر ---------- */
  const header = $(".hdr");
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav?.classList.toggle("is-open", !open);
    document.body.style.overflow = !open ? "hidden" : "";
  });
  $$("#nav a").forEach(a => a.addEventListener("click", () => {
    toggle?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("is-open");
    document.body.style.overflow = "";
  }));

  /* ---------- ظهور ---------- */
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach(el => el.classList.add("in"));
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  if (io) $$(".reveal").forEach(el => io.observe(el));

  /* ---------- سيرفس وركر ---------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();

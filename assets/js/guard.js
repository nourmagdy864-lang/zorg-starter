/* ============================================================
   ZORG STARTER — guard.js
   حماية الديمو. الملف ده مش بيتظبط — سيبه زي ما هو.

   شغله: لو config.js لسه فيه أرقام سينيوريتا الحقيقية (الديمو)،
   والموقع شغال على أي دومين غير رابط الديمو الرسمي، بيقفل أزرار
   الطلب والاتصال ويطلع بانر للمطوّر — عشان مفيش طلب حقيقي يوصل
   لسينيوريتا من موقع عميل لسه مااتظبطش.

   على رابط الديمو نفسه (nourmagdy864-lang.github.io/zorg-starter)
   مفيش أي حاجة بتتغير: لا بانر ولا أزرار مقفولة.
   ============================================================ */
(function () {
  "use strict";

  /* بصمة الديمو — أرقام سينيوريتا الحقيقية اللي متشحنة مع القالب */
  var DEMO = {
    phone: "201124767732",
    whatsapp: "201124767732",
    host: "nourmagdy864-lang.github.io",
    path: "/zorg-starter"
  };

  var C = window.ZORG || {};
  var contact = C.contact || {};
  var digits = function (v) { return String(v == null ? "" : v).replace(/\D/g, ""); };

  /* أي رقم من أرقام الديمو لسه موجود = الإعدادات مش اتغيّرت */
  var demoFields = [];
  if (digits(contact.phone) && digits(contact.phone) === DEMO.phone) demoFields.push("contact.phone");
  if (digits(contact.whatsapp) && digits(contact.whatsapp) === DEMO.whatsapp) demoFields.push("contact.whatsapp");

  var path = location.pathname;
  var onDemoUrl = location.hostname === DEMO.host &&
    (path === DEMO.path || path.indexOf(DEMO.path + "/") === 0);
  /* للمعاينة المحلية للديمو نفسه: زوّد ?demo-preview=1 على الرابط */
  var previewing = /(^|[?&])demo-preview=1(&|$)/.test(location.search);

  var active = demoFields.length > 0 && !onDemoUrl && !previewing;

  window.ZORG_GUARD = {
    active: active,
    demoConfig: demoFields.length > 0,
    onDemoUrl: onDemoUrl,
    demoFields: demoFields
  };

  if (!active) return;

  var root = document.documentElement;
  root.classList.add("guard-on");

  function buildBanner() {
    var el = document.createElement("div");
    el.className = "guard";
    el.setAttribute("role", "alert");
    el.setAttribute("dir", "rtl");
    el.innerHTML =
      '<div class="guard-in"><div class="guard-txt">' +
        '<b>وضع الديمو — إعدادات سينيوريتا لسه موجودة (' + demoFields.join(" + ") + ')</b>' +
        '<span>أزرار الطلب والاتصال مقفولة عشان مفيش طلب حقيقي يوصل لسينيوريتا. غيّر التليفون والواتساب في <code>config.js</code>، وبعدها كمّل تشك ليست «قبل النشر» في <code>README.md</code>.</span>' +
        '<span class="guard-en" dir="ltr">Demo config detected: order and call actions are disabled. Replace <code>contact.phone</code> and <code>contact.whatsapp</code> in config.js, then follow the pre-deploy checklist in README.md.</span>' +
      '</div></div>';
    document.body.insertBefore(el, document.body.firstChild);
    var fit = function () { root.style.setProperty("--guard-h", el.offsetHeight + "px"); };
    fit();
    window.addEventListener("resize", fit);
    return el;
  }

  var banner = null;
  function ensureBanner() {
    if (!banner) banner = buildBanner();
    return banner;
  }

  /* أي لينك طلب أو اتصال بيتقفل هنا كمان، حتى لو اتبني في مكان تاني */
  function isOrderOrCall(a) {
    var href = (a.getAttribute("href") || "").trim();
    return a.hasAttribute("data-guard-blocked") ||
      /^tel:/i.test(href) ||
      /^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(href);
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a || !isOrderOrCall(a)) return;
    e.preventDefault();
    e.stopPropagation();
    a.setAttribute("aria-disabled", "true");
    var b = ensureBanner();
    b.classList.remove("is-flash");
    void b.offsetWidth;
    b.classList.add("is-flash");
  }, true);

  if (document.body) ensureBanner();
  else document.addEventListener("DOMContentLoaded", ensureBanner);
})();

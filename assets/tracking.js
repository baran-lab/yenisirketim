/* yenisirketim.com — consent, GA4 lead events, optional Meta Pixel */
(function () {
  var META_PIXEL_ID = "";
  var GA_ID = "G-0MQ6PFHBD7";
  var CONSENT_KEY = "yc_consent";
  var CONSENT_ALL = {
    analytics_storage: "granted",
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted"
  };
  var CONSENT_DENIED = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  };

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  if (typeof window.gtag !== "function") window.gtag = gtag;

  function consentValue() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      return null;
    }
  }

  function grantConsent() {
    window.gtag("consent", "update", CONSENT_ALL);
    loadMetaPixel();
  }

  function denyConsent() {
    window.gtag("consent", "update", CONSENT_DENIED);
  }

  function loadGa() {
    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  function loadMetaPixel() {
    if (!META_PIXEL_ID) return;
    if (consentValue() !== "y") return;
    if (window.fbq) {
      window.fbq("track", "PageView");
      return;
    }
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  function isWhatsAppHref(href) {
    if (!href) return false;
    return href.indexOf("wa.me") !== -1 || href.indexOf("api.whatsapp.com") !== -1;
  }

  function trackWhatsAppClick() {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { method: "whatsapp", event_category: "engagement" });
      window.gtag("event", "whatsapp_click", { method: "whatsapp" });
    }
    if (META_PIXEL_ID && typeof window.fbq === "function") {
      window.fbq("track", "Contact");
    }
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      if (isWhatsAppHref(a.getAttribute("href") || a.href)) trackWhatsAppClick();
    },
    true
  );

  window.ycGrantConsent = grantConsent;
  window.ycDenyConsent = denyConsent;
  window.ycSetConsent = function (v) {
    try {
      localStorage.setItem(CONSENT_KEY, v);
    } catch (e) {}
    var bar = document.getElementById("ckbar");
    if (bar) bar.classList.remove("on");
    if (v === "y") grantConsent();
    else denyConsent();
  };

  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500
    });
    loadGa();
  }

  if (consentValue() === "y") grantConsent();

  function ensureCookieBar() {
    if (document.getElementById("ckbar")) return;
    if (consentValue()) return;
    var lang = (document.documentElement.lang || "tr").toLowerCase();
    var copy =
      lang.indexOf("zh") === 0
        ? {
            txt: '我们使用基于您同意的分析与广告 Cookie。详情：<a href="/cerez.html">Cookie 政策</a> · <a href="/kvkk.html">隐私声明</a>',
            no: "拒绝",
            ok: "接受"
          }
        : lang.indexOf("en") === 0
          ? {
              txt: 'We use consent-based analytics and advertising cookies. Details: <a href="/cerez.html">Cookie Policy</a> · <a href="/kvkk.html">Privacy Notice</a>',
              no: "Decline",
              ok: "Accept"
            }
          : {
              txt: 'Sitemizde, onayınıza bağlı analitik ve reklam çerezleri kullanıyoruz. Ayrıntılar: <a href="/cerez.html">Çerez Politikası</a> · <a href="/kvkk.html">KVKK Aydınlatma Metni</a>',
              no: "Reddet",
              ok: "Kabul Et"
            };
    var bar = document.createElement("div");
    bar.className = "ckbar on";
    bar.id = "ckbar";
    bar.innerHTML =
      '<div class="ckin"><p>' +
      copy.txt +
      '</p><div class="ckbtns"><button class="ck-no no" type="button">' +
      copy.no +
      '</button><button class="ck-ok ok" type="button">' +
      copy.ok +
      "</button></div></div>";
    document.body.appendChild(bar);
    bar.querySelector(".ck-ok, .ok").addEventListener("click", function () {
      window.ycSetConsent("y");
    });
    bar.querySelector(".ck-no, .no").addEventListener("click", function () {
      window.ycSetConsent("n");
    });
    if (!document.getElementById("yc-ck-style")) {
      var st = document.createElement("style");
      st.id = "yc-ck-style";
      st.textContent =
        ".ckbar{position:fixed;left:0;right:0;bottom:0;background:#0b2540;color:#cfe3d9;padding:14px 20px;z-index:120;display:none;box-shadow:0 -6px 24px rgba(0,0,0,.2)}.ckbar.on{display:block}.ckin{max-width:1160px;margin:0 auto;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:space-between}.ckin p{font-size:13.5px;margin:0;max-width:760px}.ckin a{color:#3ed9a4}.ckbtns{display:flex;gap:10px}.ckbtns button{border:0;border-radius:8px;padding:9px 18px;font-weight:700;font-size:13.5px;cursor:pointer}.ck-ok,.ckbtns .ok{background:#0fa47a;color:#fff}.ck-no,.ckbtns .no{background:transparent;color:#cfe3d9;border:1px solid rgba(255,255,255,.35)}";
      document.head.appendChild(st);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureCookieBar);
  } else {
    ensureCookieBar();
  }
})();

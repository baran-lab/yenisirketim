/* Motion for every page. Progressive: reveals and the hero film are
   opted in here, never by hiding content in CSS up front.
   Hero film: Julien Goettelmann, Pexels — see the comment in index.html. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var desktop = window.matchMedia ? window.matchMedia("(min-width: 900px) and (pointer: fine)") : null;
  var saveData = navigator.connection && navigator.connection.saveData;

  var video = document.querySelector(".hero-video");
  if (video && !reduce && !saveData) {
    var armed = false;
    function armVideo() {
      if (armed || (desktop && !desktop.matches)) return;
      armed = true;
      function begin() {
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        if (video.canPlayType('video/webm; codecs="vp9"')) {
          var webm = document.createElement("source");
          webm.src = "/media/hero-bosphorus.webm";
          webm.type = 'video/webm; codecs="vp9"';
          video.appendChild(webm);
        }
        var mp4 = document.createElement("source");
        mp4.src = "/media/hero-bosphorus.mp4";
        mp4.type = "video/mp4";
        video.appendChild(mp4);
        video.preload = "metadata";
        video.addEventListener("playing", function () {
          video.classList.add("is-playing");
        }, { once: true });
        var pending = video.play();
        if (pending && pending.catch) pending.catch(function () {});
      }
      var later = window.requestIdleCallback || function (fn) { setTimeout(fn, 300); };
      if (document.readyState === "complete") later(begin);
      else window.addEventListener("load", function () { later(begin); }, { once: true });
    }
    armVideo();
    if (desktop && desktop.addEventListener) desktop.addEventListener("change", armVideo);
  }

  if (reduce || !("IntersectionObserver" in window)) return;

  var nodes = document.querySelectorAll([
    "section h2",
    "section .sub",
    "section .sec-title",
    "section .sec-sub",
    ".card",
    ".plan",
    ".ex",
    ".step",
    ".gcard",
    ".adv4 .a",
    ".band",
    "details.faqi",
    "table.cmp",
    ".stat",
    ".lead"
  ].join(","));

  if (nodes.length) {
    document.documentElement.classList.add("js-motion");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    nodes.forEach(function (el) {
      if (el.classList.contains("reveal")) return;
      var i = 0;
      var sib = el;
      while ((sib = sib.previousElementSibling) && i < 5) i += 1;
      el.style.setProperty("--reveal-delay", Math.min(i, 5) * 70 + "ms");
      var rect = el.getBoundingClientRect();
      var seen = rect.top < window.innerHeight * 0.92 && rect.bottom > 40;
      el.classList.add("reveal");
      if (seen) el.classList.add("is-in");
      else io.observe(el);
    });
  }

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (!isFinite(target)) return;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var finalText = el.textContent;
    var started = false;
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || started) return;
        started = true;
        watch.disconnect();
        var t0 = performance.now();
        var dur = 1100;
        function tick(now) {
          var p = Math.min(1, (now - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = finalText;
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    watch.observe(el);
  });
})();

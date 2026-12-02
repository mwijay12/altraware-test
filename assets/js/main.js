/* ============================================================
   ALTRAWARE — shared runtime (vanilla)
   nav/footer · theme · reveal · letter engine · bowl glow
   ============================================================ */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var smooth = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* The supplied Altraware brand mark is shared by the nav, footer and intro. */
  var MARK = '<img src="assets/images/altraware-mark.png" alt="" aria-hidden="true">';
  var CHEVRON = '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" stroke="#0b1d3a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var SUN = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>';
  var MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z"/></svg>';

  var PAGE = document.body.getAttribute("data-page") || "";
  var NAV_LINKS = [
    ["platforms", "Platforms", "platforms.html"],
    ["services", "Services", "services.html"],
    ["impact", "Impact", "impact.html"],
    ["pricing", "Pricing", "pricing.html"],
    ["about", "Company", "about.html"]
  ];

  /* ---------------- inject nav ---------------- */
  function buildNav() {
    var slot = $("#nav-slot");
    if (!slot) return;
    var links = NAV_LINKS.map(function (l) {
      return '<a href="' + l[2] + '"' + (PAGE === l[0] ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
    }).join("");
    var mLinks = NAV_LINKS.map(function (l, i) {
      return '<a class="mm-link" href="' + l[2] + '">' + l[1] + "<small>0" + (i + 1) + "</small></a>";
    }).join("") + '<a class="mm-link" href="contact.html">Contact<small>06</small></a>';
    slot.outerHTML =
      '<header class="nav" id="nav">' +
        '<a class="brand" href="index.html" aria-label="Altraware home">' + MARK + "<span>Altraware</span></a>" +
        '<nav class="links" aria-label="Primary">' + links + "</nav>" +
        '<div class="nav-right">' +
          '<button class="icon-btn theme-toggle" type="button" aria-label="Toggle colour theme">' + SUN + MOON + "</button>" +
          '<a class="login" href="https://wa.me/255792867427" target="_blank" rel="noopener">WhatsApp</a>' +
          '<span class="navcta"><a class="btn" href="contact.html"><span class="lbl">Start a project</span><span class="dot">' + CHEVRON + "</span></a></span>" +
          '<button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>' +
        "</div>" +
      "</header>" +
      '<div class="mobile-menu" id="mobile-menu" aria-hidden="true">' + mLinks +
        '<div class="mm-foot"><a href="mailto:altrawaretechnology@gmail.com">Email</a><a href="https://github.com/mwijay12" target="_blank" rel="noopener">GitHub</a><a href="https://wa.me/255792867427" target="_blank" rel="noopener">WhatsApp</a></div>' +
      "</div>";
  }

  /* ---------------- inject footer ---------------- */
  function buildFooter() {
    var slot = $("#footer-slot");
    if (!slot) return;
    slot.outerHTML =
      '<footer class="footer">' +
        '<div class="wrap">' +
          '<div class="f-top">' +
            '<div class="f-brand">' +
              '<a class="brand" href="index.html" style="color:#fff">' + MARK + "<span>Altraware</span></a>" +
              '<p>Rooted at home. Engineered for the world. Websites, apps and business systems — in Kiswahili and English, with M-Pesa at the core.</p>' +
              '<span class="eyebrow" style="color:rgba(255,255,255,.4)">Dar es Salaam · 6.7924° S · Est. 2025</span>' +
            "</div>" +
            '<div class="f-col"><h4>Explore</h4>' +
              '<a href="platforms.html">Platforms</a><a href="services.html">Services</a><a href="impact.html">Impact &amp; work</a><a href="pricing.html">Pricing</a></div>' +
            '<div class="f-col"><h4>Company</h4>' +
              '<a href="about.html">Our story</a><a href="about.html#people">The founders</a><a href="contact.html">Start a project</a><a href="contact.html#visit">Visit us</a></div>' +
            '<div class="f-col"><h4>Talk to us</h4>' +
              '<a href="https://wa.me/255792867427" target="_blank" rel="noopener">WhatsApp ↗</a>' +
              '<a href="mailto:altrawaretechnology@gmail.com">altrawaretechnology@gmail.com</a>' +
              '<a href="tel:+255792867427">+255 792 867 427</a>' +
              '<a href="https://github.com/mwijay12" target="_blank" rel="noopener">GitHub ↗</a></div>' +
          "</div>" +
          '<div class="f-word">ALTRAWARE</div>' +
          '<div class="f-base"><span>© <span id="year"></span> Altraware Technology · Dar es Salaam, Tanzania</span>' +
            '<span class="fb-links"><a href="pricing.html#faq">FAQ</a><a href="contact.html">Privacy &amp; data promise</a><span>Mon–Sat · 8:00–18:00 EAT</span></span></div>' +
        "</div>" +
      "</footer>";
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------------- brand intro / splash ---------------- */
  function initSplash() {
    var splash = $("#splash");
    if (!splash) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var done = function () {
      splash.classList.add("is-out");
      window.setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); }, reduced ? 0 : 700);
    };
    window.setTimeout(done, reduced ? 0 : 1150);
  }

  /* ---------------- theme ---------------- */
  function setTheme(next) {
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("altraware-theme", next); } catch (e) {}
    var meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", next === "dark" ? "#060b14" : "#ffffff");
    window.dispatchEvent(new CustomEvent("themechange"));
  }
  function initTheme() {
    var btn = $(".theme-toggle");
    if (btn) btn.addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ---------------- mobile menu ---------------- */
  function initMenu() {
    var btn = $(".menu-btn"), menu = $("#mobile-menu");
    if (!btn || !menu) return;
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("open"); btn.classList.remove("open"); document.body.classList.remove("menu-open"); }); });
  }

  /* ---------------- nav behaviour (inner pages) ---------------- */
  function initNav() {
    var nav = $("#nav"); if (!nav) return;
    if (PAGE !== "home") {
      var onScroll = function () { nav.classList.toggle("on", window.scrollY > 260); };
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
  }

  /* ---------------- local content draft overlay ---------------- */
  function applySiteDraft() {
    var saved;
    try { saved = JSON.parse(localStorage.getItem("altraware-site-draft-v1") || "null"); }
    catch (e) { return; }
    if (!saved || typeof saved !== "object") return;
    $$('[data-site-edit]').forEach(function (el) {
      var value = saved[el.getAttribute("data-site-edit")];
      if (typeof value === "string") el.textContent = value;
    });
    $$('[data-site-href]').forEach(function (el) {
      var value = saved[el.getAttribute("data-site-href")];
      if (typeof value !== "string") return;
      try {
        var safe = new URL(value, window.location.href);
        if (safe.protocol === "https:" || safe.origin === window.location.origin) el.setAttribute("href", value);
      } catch (e) {}
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  function initReveal() {
    var els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- colour helpers ---------------- */
  function hexRgb(h) {
    h = (h || "").trim();
    if (h.charAt(0) !== "#") return [11, 29, 58];
    if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, t) { return "rgb(" + Math.round(lerp(a[0], b[0], t)) + "," + Math.round(lerp(a[1], b[1], t)) + "," + Math.round(lerp(a[2], b[2], t)) + ")"; }
  function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name); }

  /* ---------------- letter reveal engine ---------------- */
  function splitChars(el) {
    var chars = [];
    if (!el) return chars;
    (function walk(node, flag) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/);
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { node.insertBefore(document.createTextNode(part), n); return; }
            var w = document.createElement("span");
            w.className = "w"; w.style.display = "inline-block"; w.style.whiteSpace = "nowrap";
            for (var k = 0; k < part.length; k++) {
              var s = document.createElement("span");
              s.className = "c" + (flag ? " hl" : "");
              s.textContent = part.charAt(k);
              s.style.display = "inline-block";
              w.appendChild(s); chars.push(s);
            }
            node.insertBefore(w, n);
          });
          node.removeChild(n);
        } else if (n.nodeType === 1 && n.nodeName !== "BR") {
          walk(n, flag || (n.classList && n.classList.contains("hl")));
        }
      });
    })(el, false);
    return chars;
  }

  function paint(chars, p, spread, final, accent, ghost, flagFinal) {
    var n = chars.length || 1;
    var F = hexRgb(final), A = hexRgb(accent), G = hexRgb(ghost), FF = hexRgb(flagFinal || accent);
    for (var i = 0; i < chars.length; i++) {
      var s = chars[i];
      var t = clamp((p * (1 + spread) - i / n) / spread, 0, 1);
      var o, b, col;
      if (t <= 0) { o = 0; b = 8; col = G; }
      else if (t < 0.35) { var u = smooth(t / 0.35); o = u; b = lerp(8, 1.5, u); col = G; }
      else if (t < 0.7) { var v = smooth((t - 0.35) / 0.35); o = 1; b = lerp(1.5, 0, v); col = null; col = hexMix(G, A, v); }
      else { var w = smooth((t - 0.7) / 0.3); o = 1; b = 0; col = hexMix(A, s.classList.contains("hl") ? FF : F, w); }
      s.style.opacity = o;
      s.style.filter = "blur(" + b.toFixed(2) + "px)";
      s.style.color = typeof col === "string" ? col : mix(col, col, 0);
    }
    function hexMix(a, b, t) { return mix(a, b, t); }
  }

  /* ---------------- bowl glow ---------------- */
  var QT = [0, .03, .08, .18, .40, .66, .87, 1.15, 1.43, 1.8];
  var TIP = [.30, .45, .65, .80, .95, 1.05, 1.05, 1.10, 1.30, 2.40];
  var HALF = [.34, .38, .38, .38, .38, .46, .66, .90, 1.60, 3.00];
  var SOFT = [.22, .26, .22, .22, .19, .16, .13, .10, .10, .10];

  function table(q, arr) {
    if (q <= 0) return arr[0];
    for (var i = 1; i < QT.length; i++) {
      if (q <= QT[i]) { var t = (q - QT[i - 1]) / (QT[i] - QT[i - 1]); return lerp(arr[i - 1], arr[i], t); }
    }
    return arr[arr.length - 1];
  }

  function Bowl(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.W = canvas.width; this.H = canvas.height;
    this.img = this.ctx.createImageData(this.W, this.H);
    this.cur = { tip: -.3, half: .3, soft: .1 };
    this.start = performance.now();
    this.q = 0;
    this.rim = hexRgb(cssVar("--bowl-rim") || "#d2daff"); this.core = hexRgb(cssVar("--bowl-core") || "#8fd5f1");
    this.outside = hexRgb(cssVar("--bowl-outside") || cssVar("--bg") || "#ffffff");
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var self = this;
    window.addEventListener("themechange", function () {
      self.outside = hexRgb(cssVar("--bowl-outside") || cssVar("--bg"));
      self.rim = hexRgb(cssVar("--bowl-rim") || "#d2daff");
      self.core = hexRgb(cssVar("--bowl-core") || "#8fd5f1");
    });
    window.addEventListener("resize", function () { self.q = window.scrollY / window.innerHeight; });
    this.q = window.scrollY / window.innerHeight;
    if (this.reduced) { this.cur = { tip: table(0, TIP), half: table(0, HALF), soft: table(0, SOFT) }; }
    this.raf = requestAnimationFrame(function (t) { self.frame(t); });
  }
  Bowl.prototype.target = function (q) { return { tip: table(q, TIP), half: table(q, HALF), soft: table(q, SOFT) }; };
  Bowl.prototype.frame = function (t) {
    var self = this;
    var tgt = this.target(this.q);
    if (this.reduced) { this.cur = tgt; }
    else {
      var el = t - this.start;
      if (el < 250) { this.cur.tip = -.3; this.cur.half = .3; this.cur.soft = .1; }
      else if (el < 1300) {
        var u = smooth((el - 250) / 1050);
        this.cur.tip = lerp(-.3, tgt.tip, u); this.cur.half = lerp(.3, tgt.half, u); this.cur.soft = lerp(.1, tgt.soft, u);
      } else {
        this.cur.tip += (tgt.tip - this.cur.tip) * .12;
        this.cur.half += (tgt.half - this.cur.half) * .12;
        this.cur.soft += (tgt.soft - this.cur.soft) * .12;
      }
    }
    var drift = this.reduced ? 0 : 1;
    var tip = this.cur.tip + Math.sin(t * .00033 + 1.3) * .02 * drift;
    var half = this.cur.half + Math.sin(t * .0005) * .015 * drift;
    var soft = Math.max(.02, this.cur.soft);
    this.render(tip, half, soft);
    this.raf = requestAnimationFrame(function (t2) { self.frame(t2); });
  };
  Bowl.prototype.render = function (tip, half, soft) {
    var W = this.W, H = this.H, aspect = window.innerWidth / window.innerHeight;
    var data = this.img.data;
    var rim = this.rim, core = this.core, out = this.outside;
    var RND = .25;
    // edge polyline
    var ex = [], ey = [];
    if (tip > .02) {
      for (var i = 0; i <= 48; i++) {
        var yy = -.3 + (.3 + tip) * (i / 48);
        var b = Math.max(0, 1 - yy / tip);
        ex.push(half * aspect * Math.pow(b, .72)); ey.push(yy);
      }
    }
    var k = 0;
    for (var j = 0; j < H; j++) {
      var py = (j + .5) / H;
      for (var i2 = 0; i2 < W; i2++) {
        var px = Math.abs((i2 + .5) / W - .5) * aspect;
        var r = out[0], gC = out[1], bC = out[2];
        if (ex.length) {
          var minD = 1e9;
          for (var s = 0; s < ex.length - 1; s++) {
            var ax = ex[s], ay = ey[s], bx = ex[s + 1], by = ey[s + 1];
            var dx = bx - ax, dy = by - ay;
            var len = dx * dx + dy * dy || 1e-9;
            var tt = ((px - ax) * dx + (py - ay) * dy) / len;
            tt = tt < 0 ? 0 : tt > 1 ? 1 : tt;
            var cx = ax + dx * tt - px, cy = ay + dy * tt - py;
            var d = cx * cx + cy * cy;
            if (d < minD) minD = d;
          }
          var inside = py < tip && px < half * aspect * Math.pow(Math.max(0, 1 - py / tip), .72);
          var sd = Math.sqrt(minD) * (inside ? -1 : 1) - RND;
          var gg = 1 - smooth((sd + soft) / (2 * soft));
          var col;
          if (gg < .38) col = mixArr(out, rim, smooth(gg / .38));
          else col = mixArr(rim, core, smooth((gg - .38) / .62));
          r = col[0]; gC = col[1]; bC = col[2];
        }
        data[k++] = r; data[k++] = gC; data[k++] = bC; data[k++] = 255;
      }
    }
    this.ctx.putImageData(this.img, 0, 0);
  };
  function mixArr(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }

  /* ---------------- page hero letter intro ---------------- */
  function initPageHero() {
    var h = $("[data-split-hero]");
    if (!h) return;
    var chars = splitChars(h);
    var final = cssVar("--ink"), accent = "#3f7cff", ghost = cssVar("--bg");
    var flag = cssVar("--accent"), progress = 0;
    paint(chars, 0, .35, final, accent, ghost, flag);
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      progress = clamp((ts - start) / 1250, 0, 1);
      ghost = cssVar("--bg");
      paint(chars, progress, .35, cssVar("--ink"), accent, ghost, cssVar("--accent"));
      if (progress < 1) requestAnimationFrame(step);
    }
    window.addEventListener("themechange", function () {
      ghost = cssVar("--bg");
      paint(chars, progress, .35, cssVar("--ink"), accent, ghost, cssVar("--accent"));
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { progress = 1; paint(chars, 1, .35, cssVar("--ink"), accent, cssVar("--bg"), cssVar("--accent")); }
    else requestAnimationFrame(step);
  }

  /* ---------------- boot ---------------- */
  initSplash();
  buildNav();
  buildFooter();
  initTheme();
  initMenu();
  initNav();
  initReveal();
  applySiteDraft();
  initPageHero();
  document.documentElement.classList.add("js");
  if (PAGE !== "home") requestAnimationFrame(function () { document.body.classList.add("ready"); });

  window.AW = {
    $: $, clamp: clamp, smooth: smooth, lerp: lerp,
    splitChars: splitChars, paint: paint, Bowl: Bowl,
    hexRgb: hexRgb, cssVar: cssVar, mix: mixArr
  };
})();
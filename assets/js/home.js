/* ============================================================
   ALTRAWARE — home scene
   hero letters · statement pin · dark split · ship zoom
   ============================================================ */
(function () {
  "use strict";
  var AW = window.AW;
  if (!AW || !document.getElementById("hero")) return;
  var clamp = AW.clamp, $ = AW.$;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* split the three text blocks */
  var h1 = $("#h1"), stmt = $("#stmt"), h2 = $("#h2");
  var heroChars = AW.splitChars(h1);
  var stmtChars = AW.splitChars(stmt);
  var darkChars = AW.splitChars(h2);
  var heroProgress = 0;

  var ACCENT = "#9276dd", GHOST = "#ffffff";
  var darkFinal = "#ffffff", darkAccent = "#8fe6f4", darkGhost = "#5c6f92";

  function ink() { return AW.cssVar("--ink"); }
  function flag() { return AW.cssVar("--accent"); }
  function ghost() { return AW.cssVar("--bg"); }

  /* first paint at p=0 */
  AW.paint(heroChars, 0, .35, ink(), ACCENT, ghost(), flag());
  AW.paint(stmtChars, 0, .16, ink(), ACCENT, ghost(), flag());
  AW.paint(darkChars, 0, .35, darkFinal, darkAccent, darkGhost, darkAccent);

  /* bowl */
  var bg = $("#bg");
  var bowl = bg ? new AW.Bowl(bg) : null;

  /* hero time-based reveal */
  function heroIntro() {
    if (reduced) { heroProgress = 1; AW.paint(heroChars, 1, .35, ink(), ACCENT, ghost(), flag()); return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      heroProgress = clamp((ts - start) / 1250, 0, 1);
      AW.paint(heroChars, heroProgress, .35, ink(), ACCENT, ghost(), flag());
      if (heroProgress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* scroll-driven scenes */
  var nav = $("#nav"), split = $("#split"), row = $("#row"), scenePhoto = $("#scene-photo");
  var ticking = false;

  function onScroll() {
    var q = window.scrollY / window.innerHeight;
    if (bowl) bowl.q = q;

    /* statement rise + reveal */
    var s = clamp((q - .69) / .74, 0, 1);
    var ty = .205 * Math.pow(1 - s, 2) * window.innerHeight;
    stmt.style.transform = "translateY(" + ty.toFixed(1) + "px)";
    var p = clamp((q - .56) / 2.03, 0, 1);
    if (reduced) p = 1;
    AW.paint(stmtChars, p, .16, ink(), ACCENT, ghost(), flag());
    if (nav) nav.classList.toggle("on", p > .4);

    /* dark split */
    if (split) {
      var top = split.getBoundingClientRect().top;
      var p2 = clamp((.8 - top / window.innerHeight) / .65, 0, 1);
      if (reduced) p2 = 1;
      AW.paint(darkChars, p2, .35, darkFinal, darkAccent, darkGhost, darkAccent);
      if (row) row.classList.toggle("in", p2 > .92);
      if (scenePhoto) {
        var sc = 1.08 - .08 * clamp(1 - top / window.innerHeight, 0, 1);
        scenePhoto.style.transform = "scale(" + sc.toFixed(4) + ")";
      }
    }
    ticking = false;
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  window.addEventListener("themechange", function () {
    AW.paint(heroChars, heroProgress, .35, ink(), ACCENT, ghost(), flag());
    req();
  });

  /* boot */
  requestAnimationFrame(function () {
    document.body.classList.add("ready");
    heroIntro();
    onScroll();
  });
})();
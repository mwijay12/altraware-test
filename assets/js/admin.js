/* Altraware Studio: local-only content drafts for reviewing real homepage copy. */
(function () {
  "use strict";
  var KEY = "altraware-site-draft-v1";
  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };
  var DEFAULTS = {
    homeHeadlineLead: "Rooted at",
    homeHeadlineAccent: "home.",
    homeHeadlineTail: "Engineered for the world.",
    homeIntro: "11 live projects · Kiswahili & English · M-Pesa native",
    heroCtaLabel: "Start your project",
    heroCtaHref: "contact.html",
    projectFaidaTitle: "Faida POS",
    projectFaidaSummary: "Offline-first retail operating system — sales, stock alarms, staff accounts and instant thermal receipts. Web terminal plus Flutter Android app.",
    projectFaidaHref: "https://faida-hq.vercel.app/",
    projectUautTitle: "UAUT Connect",
    projectUautSummary: "Campus and admissions portal for the United African University of Tanzania, Kigamboni.",
    projectUautHref: "https://www.uautconnect.com/",
    projectNikeTitle: "Nike TZ Store",
    projectNikeSummary: "High-performance sneaker store — live inventory, mobile money checkout and lightning-fast filtering.",
    projectNikeHref: "https://niketz.vercel.app/",
    serviceWebSummary: "Be found. Be contacted. Be trusted. Landing pages to full business sites with booking, ordering, catalogues and WhatsApp — optimised to load in under 2 seconds on Tanzanian networks.",
    serviceAppSummary: "Operations, customer and offline-first apps — digitise the clipboard, put your business in your customer's pocket, and keep working when the network drops.",
    serviceSystemSummary: "Purpose-built platforms that run your whole operation — sales, stock, attendance, fees and guardian communication — designed for limited connectivity and real compliance."
  };
  var LABELS = { overview: "Overview", home: "Homepage", work: "Featured work", services: "Services", preview: "Preview site", settings: "Workspace settings" };
  var saved = readSaved();
  var draft = Object.assign({}, DEFAULTS, saved || {});
  var baseline = saved ? Object.assign({}, DEFAULTS, saved) : clone(DEFAULTS);
  var dirty = false;
  var toastTimer;
  var shell = $(".studio-shell");

  function readSaved() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
      var valid = {};
      Object.keys(DEFAULTS).forEach(function (key) {
        if (typeof raw[key] === "string" && raw[key].length <= 500) valid[key] = raw[key];
      });
      return valid;
    } catch (e) { return null; }
  }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function setPath(obj, path, value) { obj[path] = value; }
  function currentTheme() { return document.documentElement.getAttribute("data-theme") || "light"; }

  function showToast(message, error) {
    var toast = $("#studio-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.toggle("error", !!error);
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }
  function updateDirty() {
    dirty = JSON.stringify(draft) !== JSON.stringify(baseline);
    var button = $("#save-draft");
    if (button) { button.disabled = !dirty; button.textContent = dirty ? "Save draft" : "Saved"; }
    var summary = $("#draft-summary");
    if (summary) summary.textContent = dirty ? "Edits not saved" : saved ? "Draft saved here" : "No local edits";
    if (shell) shell.classList.toggle("has-unsaved", dirty);
    updateLiveCopy();
  }
  function updateLiveCopy() {
    $$('[data-preview]').forEach(function (el) {
      var key = el.getAttribute("data-preview");
      el.textContent = draft[key] || "";
    });
  }
  function populateFields() {
    $$('[data-draft]').forEach(function (field) {
      var key = field.getAttribute("data-draft");
      if (Object.prototype.hasOwnProperty.call(draft, key)) field.value = draft[key];
      field.addEventListener("input", onFieldChange);
      field.addEventListener("change", onFieldChange);
    });
    updateDirty();
  }
  function onFieldChange(event) {
    setPath(draft, event.currentTarget.getAttribute("data-draft"), event.currentTarget.value);
    updateDirty();
  }

  function saveDraft() {
    var activePanel = $(".studio-view.active");
    var required = activePanel ? $$('[required]', activePanel) : [];
    for (var i = 0; i < required.length; i++) {
      if (!required[i].checkValidity()) { required[i].reportValidity(); return; }
    }
    // Guard editable project destinations: only HTTPS external URLs or known local pages.
    var localPages = ["contact.html", "platforms.html", "services.html"];
    ["projectFaidaHref", "projectUautHref", "projectNikeHref"].forEach(function (key) {
      if (!/^https:\/\//i.test(draft[key] || "")) throw new Error("Project links must start with https://");
    });
    if (localPages.indexOf(draft.heroCtaHref) < 0) throw new Error("Choose a listed page for the main button destination.");
    try {
      localStorage.setItem(KEY, JSON.stringify(draft));
      saved = clone(draft);
      baseline = clone(draft);
      updateDirty();
      showToast("Draft saved in this browser. Preview it before exporting.");
      refreshPreview(false);
    } catch (e) { showToast(e.message || "Could not save this draft in browser storage.", true); }
  }

  function switchView(name) {
    if (!LABELS[name]) return;
    $$(".studio-view").forEach(function (panel) {
      var active = panel.getAttribute("data-panel") === name;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
    $$(".studio-link").forEach(function (button) { button.classList.toggle("active", button.getAttribute("data-view") === name); });
    $("#crumb-current").textContent = LABELS[name];
    document.title = LABELS[name] + " — Altraware Studio";
    if (shell) shell.classList.remove("rail-open");
    if (name === "preview") refreshPreview(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshPreview(forceCacheBust) {
    var frame = $("#site-preview"), selector = $("#preview-page");
    if (!frame) return;
    var page = selector ? selector.value : "index.html";
    frame.src = page + "?preview=studio" + (forceCacheBust ? "&v=" + Date.now() : "");
  }

  function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") return;
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("altraware-theme", theme); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#060b14" : "#f6f7fb";
    $$('[data-theme-value]').forEach(function (button) { button.classList.toggle("active", button.getAttribute("data-theme-value") === theme); });
  }

  function exportDraft() {
    var blob = new Blob([JSON.stringify({ product: "Altraware site draft", version: 1, exportedAt: new Date().toISOString(), content: draft }, null, 2)], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "altraware-site-draft.json";
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    showToast("Draft JSON downloaded. It is not deployed to the live site.");
  }

  function importDraft(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || "{}"));
        var incoming = parsed.content && typeof parsed.content === "object" ? parsed.content : parsed;
        Object.keys(DEFAULTS).forEach(function (key) {
          if (typeof incoming[key] === "string" && incoming[key].length <= 500) draft[key] = incoming[key];
        });
        populateValuesOnly();
        updateDirty();
        showToast("Draft imported for review. Save when you are ready.");
      } catch (e) { showToast("That file is not valid Altraware draft JSON.", true); }
      $("#import-draft").value = "";
    };
    reader.readAsText(file);
  }

  function populateValuesOnly() {
    $$('[data-draft]').forEach(function (field) {
      var key = field.getAttribute("data-draft");
      field.value = draft[key] || "";
    });
  }

  function resetDraft() {
    if (!window.confirm("Discard this browser's saved Altraware draft and restore the original homepage copy?")) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    saved = null;
    draft = clone(DEFAULTS);
    baseline = clone(DEFAULTS);
    populateValuesOnly();
    updateDirty();
    showToast("Local draft cleared. Original site copy restored.");
    refreshPreview(true);
  }

  $$(".studio-link").forEach(function (button) { button.addEventListener("click", function () { switchView(button.getAttribute("data-view")); }); });
  $$('[data-view-link]').forEach(function (button) { button.addEventListener("click", function () { switchView(button.getAttribute("data-view-link")); }); });
  $("#save-draft").addEventListener("click", function () { try { saveDraft(); } catch (e) { showToast(e.message, true); } });
  $("#rail-toggle").addEventListener("click", function () { shell.classList.toggle("rail-open"); });
  $("#theme-toggle").addEventListener("click", function () { setTheme(currentTheme() === "dark" ? "light" : "dark"); });
  $$('[data-theme-value]').forEach(function (button) { button.addEventListener("click", function () { setTheme(button.getAttribute("data-theme-value")); }); });
  $("#export-draft").addEventListener("click", exportDraft);
  $("#import-draft").addEventListener("change", function (event) { importDraft(event.target.files && event.target.files[0]); });
  $("#reset-draft").addEventListener("click", resetDraft);
  $("#preview-page").addEventListener("change", function () { refreshPreview(false); });
  $("#refresh-preview").addEventListener("click", function () { refreshPreview(true); });
  $$('[data-viewport]').forEach(function (button) {
    button.addEventListener("click", function () {
      $$('[data-viewport]').forEach(function (item) { item.classList.toggle("active", item === button); });
      $(".preview-stage").classList.toggle("mobile", button.getAttribute("data-viewport") === "mobile");
    });
  });
  window.addEventListener("beforeunload", function (event) { if (dirty) { event.preventDefault(); event.returnValue = ""; } });

  populateFields();
  setTheme(currentTheme());
})();
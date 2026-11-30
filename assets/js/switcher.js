/* =========================================================
   A&A Consulting Group — Design Switcher
   Injects its own stylesheet and builds a floating control
   (bottom-right) that lets a viewer switch between the
   different website designs instantly.

   Usage: add a single line before </body> on any design page:
     <script src="assets/js/switcher.js"></script>
   ========================================================= */
(function () {
  "use strict";

/* ---- The available designs ---- */
  var DESIGNS = [
    { file: "index.html",    name: "Executive Navy",  note: "Premium \u00b7 Navy & Gold",     swatch: ["#0a1f3c", "#c6a15b"] },
    { file: "design-2.html", name: "Editorial Ivory", note: "Light \u00b7 Magazine",          swatch: ["#f7f4ee", "#1a1a1a"] },
    { file: "design-3.html", name: "Midnight Glass",  note: "Dark \u00b7 Glassmorphism",      swatch: ["#0b1410", "#3ddc97"] },
    { file: "design-4.html", name: "Grid Bold",       note: "Swiss \u00b7 High-contrast",     swatch: ["#ffffff", "#111111"] },
    { file: "design-5.html", name: "Orbit 3D",        note: "Interactive \u00b7 3D Motion",   swatch: ["#05070f", "#6ea8ff"] },
    { file: "design-7.html", name: "Obsidian 3D",     note: "Luxury \u00b7 WebGL & Gold",     swatch: ["#050811", "#d4af37"] }
  ];

  var STORE_KEY = "aa-design-preview";

  /* ---- Inject the switcher stylesheet once ---- */
  if (!document.querySelector('link[data-ds-style]')) {
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "assets/css/switcher.css";
    css.setAttribute("data-ds-style", "");
    document.head.appendChild(css);
  }

  function currentFile() {
    var path = window.location.pathname.split("/").pop();
    return !path ? "index.html" : path;
  }

  function build() {
    var current = currentFile();
    var currentDesign = DESIGNS.filter(function (d) { return d.file === current; })[0] || DESIGNS[0];

    /* ---- Floating button ---- */
    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "ds-fab";
    fab.setAttribute("aria-label", "Change website design");
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "dsPanel");
    fab.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="3"></circle>' +
      '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>' +
      "</svg>";

    /* ---- Tooltip ---- */
    var tip = document.createElement("span");
    tip.className = "ds-tip";
    tip.textContent = "Design: " + currentDesign.name;

    /* ---- Panel ---- */
    var panel = document.createElement("div");
    panel.className = "ds-panel";
    panel.id = "dsPanel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Choose a website design");

    var head = document.createElement("div");
    head.className = "ds-head";
    head.innerHTML =
      '<div><p class="ds-title">Website Designs</p><p class="ds-sub">Choose a look to preview</p></div>';
    var close = document.createElement("button");
    close.type = "button";
    close.className = "ds-close";
    close.setAttribute("aria-label", "Close design panel");
    close.innerHTML = "&times;";
    head.appendChild(close);
    panel.appendChild(head);

    var list = document.createElement("ul");
    list.className = "ds-list";

    DESIGNS.forEach(function (d) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ds-opt";
      btn.setAttribute("aria-current", d.file === current ? "true" : "false");

      var sw = document.createElement("span");
      sw.className = "ds-sw";
      sw.style.background =
        "linear-gradient(135deg, " + d.swatch[0] + " 0 50%, " + d.swatch[1] + " 50% 100%)";

      var meta = document.createElement("span");
      meta.className = "ds-meta";
      meta.innerHTML = '<span class="ds-name">' + d.name + '</span><span class="ds-note">' + d.note + "</span>";

      var check = document.createElement("span");
      check.className = "ds-check";
      check.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';

      btn.appendChild(sw);
      btn.appendChild(meta);
      btn.appendChild(check);

      btn.addEventListener("click", function () {
        if (d.file === current) { setOpen(false); return; }
        try { window.localStorage.setItem(STORE_KEY, d.file); } catch (e) { /* ignore */ }
        window.location.href = d.file;
      });

      li.appendChild(btn);
      list.appendChild(li);
    });
    panel.appendChild(list);

    var foot = document.createElement("p");
    foot.className = "ds-foot";
    foot.textContent = "A&A Consulting Group \u00b7 Design Preview";
    panel.appendChild(foot);

    document.body.appendChild(fab);
    document.body.appendChild(tip);
    document.body.appendChild(panel);

    /* ---- Behaviour ---- */
    function setOpen(open) {
      panel.classList.toggle("is-open", open);
      fab.classList.toggle("is-open", open);
      fab.setAttribute("aria-expanded", String(open));
      if (!open) tip.classList.remove("is-visible");
    }

    fab.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!panel.classList.contains("is-open"));
    });
    fab.addEventListener("mouseenter", function () {
      if (window.innerWidth > 520) tip.classList.add("is-visible");
    });
    fab.addEventListener("mouseleave", function () {
      tip.classList.remove("is-visible");
    });
    close.addEventListener("click", function () { setOpen(false); });

    document.addEventListener("click", function (e) {
      if (!panel.classList.contains("is-open")) return;
      if (panel.contains(e.target) || fab.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();

/* Side panel for abstracts and the ERC project, section highlighting,
   and reveal on scroll. Without JavaScript every abstract is simply shown
   under its paper. The cover page (index.html) uses none of this. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Side panel (main page only) ---------- */
  var panel = document.getElementById("panel");
  if (panel) initPanel();
  function initPanel() {
  var scrim = document.getElementById("scrim");
  var body = document.getElementById("panel-body");
  var kind = document.getElementById("panel-kind");
  var closeBtn = document.getElementById("panel-close");
  var lastFocus = null;
  var openId = null;

  function fill(id) {
    var src = document.getElementById(id);
    if (!src) return false;
    body.innerHTML = "";

    if (src.classList.contains("paper")) {
      var title = document.createElement("h2");
      title.className = "paper-title";
      title.id = "panel-title";
      title.textContent = src.querySelector(".paper-title").textContent;
      body.appendChild(title);
      [".paper-authors", ".paper-venue", ".paper-links", ".paper-more"].forEach(function (sel) {
        var el = src.querySelector(sel);
        if (!el) return;
        var copy = el.cloneNode(true);
        copy.querySelectorAll(".paper-hint").forEach(function (n) { n.remove(); });
        body.appendChild(copy);
      });
    } else {
      var h = document.createElement("h2");
      h.className = "panel-title";
      h.id = "panel-title";
      h.textContent = src.getAttribute("data-title") || "";
      body.appendChild(h);
      var copy = src.cloneNode(true);
      copy.removeAttribute("id");
      copy.className = "";
      while (copy.firstChild) body.appendChild(copy.firstChild);
    }
    kind.textContent = src.getAttribute("data-kind") || "";
    return true;
  }

  function openPanel(id, opener, updateHash) {
    if (!fill(id)) return;
    if (!openId) lastFocus = opener || document.activeElement;
    openId = id;
    panel.hidden = false;
    scrim.hidden = false;
    panel.scrollTop = 0;
    requestAnimationFrame(function () {
      panel.classList.add("open");
      scrim.classList.add("open");
    });
    document.body.classList.add("no-scroll");
    closeBtn.focus({ preventScroll: true });
    if (updateHash && history.replaceState) history.replaceState(null, "", "#" + id);
  }

  function closePanel() {
    if (!openId) return;
    openId = null;
    panel.classList.remove("open");
    scrim.classList.remove("open");
    document.body.classList.remove("no-scroll");
    if (history.replaceState && location.hash) history.replaceState(null, "", location.pathname + location.search);
    var done = function () {
      panel.hidden = true;
      scrim.hidden = true;
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    if (reduceMotion) done(); else setTimeout(done, 380);
  }

  closeBtn.addEventListener("click", closePanel);
  scrim.addEventListener("click", closePanel);

  document.addEventListener("keydown", function (e) {
    if (!openId) return;
    if (e.key === "Escape") { closePanel(); return; }
    if (e.key === "Tab") {           /* keep keyboard focus inside the panel */
      var f = panel.querySelectorAll("a[href], button, summary");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* A link inside the panel to another paper switches the panel to it */
  body.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#']");
    if (!a) return;
    var target = document.getElementById(a.getAttribute("href").slice(1));
    if (target && target.querySelector && target.querySelector(".paper-more")) {
      e.preventDefault();
      openPanel(target.id, null, true);
    }
  });

  /* Papers: clicking the row (or its title) opens the panel; plain links still work */
  document.querySelectorAll(".paper").forEach(function (paper) {
    if (!paper.querySelector(".paper-more")) return;
    paper.classList.add("has-panel");

    var title = paper.querySelector(".paper-title");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "paper-toggle";
    btn.setAttribute("aria-haspopup", "dialog");
    while (title.firstChild) btn.appendChild(title.firstChild);
    title.appendChild(btn);

    var links = paper.querySelector(".paper-links");
    if (links) {
      var hint = document.createElement("li");
      hint.className = "paper-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "Abstract";
      links.appendChild(hint);
    }

    paper.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      openPanel(paper.id, btn, true);
    });
  });

  /* Other buttons and links that open a panel (the ERC project) */
  document.querySelectorAll("[data-open-panel]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      openPanel(el.getAttribute("data-open-panel"), el, false);
    });
  });

  /* Opening the site at #paper-id shows that paper's panel */
  function fromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (el && el.classList.contains("has-panel")) {
      el.scrollIntoView({ block: "center" });
      openPanel(id, el.querySelector(".paper-toggle"), false);
    }
  }
  fromHash();

  /* Section links close the panel if it is open */
  document.querySelectorAll(".site-nav a, .brand").forEach(function (a) {
    a.addEventListener("click", function () { if (openId) closePanel(); });
  });
  }

  /* ---------- Highlight the section being read ---------- */
  var navLinks = {};
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href.charAt(0) === "#") navLinks[href.slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var current = null;
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          if (current) current.classList.remove("is-active");
          current = navLinks[en.target.id] || null;
          if (current) current.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(navLinks).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) so.observe(s);
    });
  }

  /* ---------- Gentle reveal on scroll; red bars draw in ---------- */
  var items = document.querySelectorAll(".reveal, .section-title, .band-bars");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }
})();

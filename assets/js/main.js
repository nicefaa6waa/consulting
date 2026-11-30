/* =========================================================
   A&A Consulting Group — Interactions
   - Sticky header + scroll progress bar
   - Mobile navigation toggle
   - Smooth scrolling with header offset
   - Active link highlighting on scroll
   - Scroll reveal (with stagger)
   - Hero entrance choreography
   - 3D card tilt + cursor spotlight
   - Magnetic buttons
   - Parallax layers
   - Back-to-top button
   - Contact form validation
   - Footer year
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var header = document.getElementById("siteHeader");
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");
  var toTop = document.getElementById("toTop");
  var progress = document.getElementById("scrollProgress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]")).map(function (sec) {
    return { id: sec.getAttribute("id"), el: sec };
  });

  /* -------- Hero entrance -------- */
  window.requestAnimationFrame(function () {
    document.body.classList.add("is-loaded");
  });

  /* -------- Mobile navigation -------- */
  function closeNav() {
    if (!primaryNav || !navToggle) return;
    primaryNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    primaryNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* -------- Smooth scrolling with header offset -------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH + 1;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* -------- Scroll reveal with stagger -------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  revealEls.forEach(function (el) {
    var siblings = Array.prototype.slice.call(el.parentElement.children).filter(function (c) {
      return c.classList.contains("reveal");
    });
    if (siblings.length > 1) {
      var i = siblings.indexOf(el);
      el.style.transitionDelay = Math.min(i * 90, 540) + "ms";
    }
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* -------- 3D tilt + cursor spotlight on service cards -------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".service-card").forEach(function (card) {
      card.addEventListener("mouseenter", function () {
        card.classList.add("tilt");
      });
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        var rx = (0.5 - py) * 6;
        var ry = (px - 0.5) * 8;
        card.style.transform =
          "perspective(900px) translateY(-8px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      card.addEventListener("mouseleave", function () {
        card.classList.remove("tilt");
        card.style.transform = "";
      });
    });
  }

  /* -------- Magnetic buttons -------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var mx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        var my = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        btn.style.transform = "translate(" + (mx * 6).toFixed(2) + "px," + (my * 5).toFixed(2) + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* -------- Parallax layers -------- */
  var parallaxEls = Array.prototype.slice
    .call(document.querySelectorAll("[data-parallax]"))
    .map(function (el) {
      return { el: el, speed: parseFloat(el.getAttribute("data-parallax")) || 0.1, center: 0 };
    });

  function measureParallax() {
    parallaxEls.forEach(function (item) { item.el.style.transform = ""; });
    var y = window.scrollY || window.pageYOffset;
    parallaxEls.forEach(function (item) {
      var r = item.el.getBoundingClientRect();
      item.center = r.top + y + r.height / 2;
    });
  }

  function applyParallax() {
    if (reduceMotion || !parallaxEls.length) return;
    var vh = window.innerHeight;
    var vc = (window.scrollY || window.pageYOffset) + vh / 2;
    parallaxEls.forEach(function (item) {
      var p = vc - item.center;
      if (p > vh) p = vh;
      else if (p < -vh) p = -vh;
      item.el.style.transform = "translate3d(0," + (p * item.speed).toFixed(2) + "px,0)";
    });
  }

  /* -------- Active link on scroll -------- */
  function updateActiveLink(y) {
    var offset = (header ? header.offsetHeight : 0) + 80;
    var current = "";
    sections.forEach(function (sec) {
      if (y + offset >= sec.el.offsetTop) current = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", (link.getAttribute("href") || "") === "#" + current);
    });
  }

  /* -------- Scroll progress -------- */
  function updateProgress() {
    if (!progress) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? ((window.scrollY || window.pageYOffset) / max) * 100 : 0;
    progress.style.width = Math.min(p, 100).toFixed(2) + "%";
  }

  /* -------- Single rAF-throttled scroll loop -------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 40);
      if (toTop) toTop.classList.toggle("show", y > 600);
      updateActiveLink(y);
      updateProgress();
      applyParallax();
      ticking = false;
    });
  }

  /* -------- Back to top -------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* -------- Contact form -------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");

  function setError(field, message) {
    var input = form.querySelector("#" + field);
    var error = form.querySelector('[data-error-for="' + field + '"]');
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message || "";
  }

  function validate() {
    var ok = true;
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) { setError("name", "Please enter your name."); ok = false; }
    else setError("name", "");

    if (!email) { setError("email", "Please enter your email address."); ok = false; }
    else if (!emailRe.test(email)) { setError("email", "Please enter a valid email address."); ok = false; }
    else setError("email", "");

    if (!message) { setError("message", "Please enter a message."); ok = false; }
    else setError("message", "");

    return ok;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!status) return;

      if (!validate()) {
        status.textContent = "Please correct the highlighted fields and try again.";
        status.className = "form-status show error";
        return;
      }

      /* ----------------------------------------------------------
         The form is a ready-to-connect structure.
         To go live, point this handler at your backend or a service
         such as Formspree / Netlify Forms and replace the block below.
         ---------------------------------------------------------- */
      status.textContent = "Thank you — your message has been received. We will be in touch shortly.";
      status.className = "form-status show success";
      form.reset();
      ["name", "email", "phone", "message"].forEach(function (f) { setError(f, ""); });
    });

    ["name", "email", "phone", "message"].forEach(function (f) {
      var input = form.querySelector("#" + f);
      if (input) {
        input.addEventListener("input", function () {
          if (input.classList.contains("invalid")) setError(f, "");
        });
      }
    });
  }

  /* -------- Footer year -------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------- Init -------- */
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    measureParallax();
    onScroll();
  });
  window.addEventListener("load", measureParallax);
  measureParallax();
  onScroll();
})();

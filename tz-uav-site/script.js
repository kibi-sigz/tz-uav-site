(function () {
  "use strict";

  /* ---------- Language ---------- */
  var STORAGE_KEY = "tz-uav-lang";
  var html = document.documentElement;
  var langButtons = document.querySelectorAll("[data-lang-btn]");

  var meta = {
    en: {
      title: "Tanzanian UAV Technology & Engineering Initiative",
      description:
        "A team of Tanzanian students and engineers based in Samara and Moscow, building local technical capability for the deployment, operation and support of unmanned aerial systems in Tanzania."
    },
    ru: {
      title: "Танзанийская инициатива по UAV-технологиям и инженерии",
      description:
        "Команда танзанийских студентов и инженеров в Самаре и Москве, развивающая локальные технические компетенции для внедрения, эксплуатации и поддержки беспилотных авиационных систем в Танзании."
    }
  };

  function applyLang(lang) {
    if (lang !== "ru") lang = "en";

    html.setAttribute("lang", lang);
    document.title = meta[lang].title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta[lang].description);

    document.querySelectorAll("[data-en]").forEach(function (el) {
      var value = el.getAttribute("data-" + lang);
      if (value !== null) el.textContent = value;
    });

    /* language-aware file links (e.g. proposal PDF) */
    document.querySelectorAll("[data-href-en]").forEach(function (el) {
      var href = el.getAttribute("data-href-" + lang);
      if (href) el.setAttribute("href", href);
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang-btn"));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (!saved) {
    saved = (navigator.language || "en").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";
  }
  applyLang(saved);

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("primary-nav");

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(e.target) || menuToggle.contains(e.target)) return;
      closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

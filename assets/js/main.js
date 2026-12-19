/* ==========================================================================
   Navigation, theme toggle, reading progress, back-to-top, scroll reveal
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var docEl = document.documentElement;
  var lang = docEl.getAttribute("data-lang") === "en" ? "en" : "zh";
  var UI = D && D.ui ? D.ui[lang] : null;

  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $all(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---------- Mobile navigation ---------- */
  function initNavigation() {
    var header = $(".site-header");
    var toggle = document.getElementById("nav-toggle");
    if (!header || !toggle) {
      return;
    }

    function setOpen(open) {
      header.classList.toggle("is-nav-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("is-nav-open"));
    });

    $all(".nav-link", header).forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (header.classList.contains("is-nav-open") && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("is-nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1000 && header.classList.contains("is-nav-open")) {
        setOpen(false);
      }
    });
  }

  /* ---------- Theme toggle (system → light → dark) ---------- */
  function initThemeToggle() {
    var button = document.getElementById("theme-toggle");
    var theme = window.SiteTheme;
    if (!button || !theme) {
      return;
    }

    var order = ["system", "light", "dark"];
    var labels = UI
      ? UI.theme
      : {
          system: "Theme: System",
          light: "Theme: Light",
          dark: "Theme: Dark",
          switchTo: "Click to switch to: "
        };

    function currentSetting() {
      var value = docEl.getAttribute("data-theme-setting");
      return order.indexOf(value) === -1 ? "system" : value;
    }

    function nextSetting() {
      var current = currentSetting();
      return order[(order.indexOf(current) + 1) % order.length];
    }

    function updateLabel() {
      var current = currentSetting();
      var next = nextSetting();
      var text = labels[current] + " · " + labels.switchTo + labels[next];
      button.setAttribute("title", text);
      button.setAttribute("aria-label", text);
    }

    button.addEventListener("click", function () {
      var next = nextSetting();
      theme.apply(next);
      theme.save(next);
      updateLabel();
    });

    if (theme.media) {
      var onSystemChange = function () {
        if (currentSetting() === "system") {
          theme.apply("system");
        }
      };
      if (theme.media.addEventListener) {
        theme.media.addEventListener("change", onSystemChange);
      } else if (theme.media.addListener) {
        theme.media.addListener(onSystemChange);
      }
    }

    updateLabel();
  }

  /* ---------- Reading progress & back-to-top ---------- */
  function initScrollUi() {
    var bar = document.getElementById("reading-progress-bar");
    var backToTop = document.getElementById("back-to-top");
    var ticking = false;

    function update() {
      var scrollTop = window.scrollY || window.pageYOffset || 0;
      var scrollHeight = docEl.scrollHeight - window.innerHeight;
      var progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
      if (bar) {
        bar.style.width = (progress * 100).toFixed(2) + "%";
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollTop > 560);
      }
      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth"
        });
      });
    }

    update();
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var elements = $all("[data-reveal]");
    if (!elements.length || prefersReducedMotion() || !("IntersectionObserver" in window)) {
      return;
    }

    // Only animate content that is already in or near the first viewport.
    // Everything further down stays fully visible from the start, so printing,
    // full-page screenshots, and anchor jumps can never leave blank sections.
    var firstScreen = elements.filter(function (el) {
      var rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 1.05 && rect.bottom > -80;
    });
    if (!firstScreen.length) {
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    firstScreen.forEach(function (el, index) {
      el.classList.add("reveal");
      el.style.transitionDelay = (index % 3) * 60 + "ms";
      observer.observe(el);
    });

    // Safety net: never leave first-screen content hidden.
    window.setTimeout(function () {
      firstScreen.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 650);
  }

  /* ---------- Boot ---------- */
  function init() {
    initNavigation();
    initThemeToggle();
    initScrollUi();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

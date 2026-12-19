/* ==========================================================================
   Site content rendering & interactions
   - Renders publications, news, courses, lectures and social links from data.js
   - Publication filters, BibTeX expand/copy, email copy, contact mailto form
   - Command-palette style site search (Ctrl/⌘ + K)
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  if (!D) {
    return;
  }

  var docEl = document.documentElement;
  var lang = docEl.getAttribute("data-lang") === "en" ? "en" : "zh";
  var root = docEl.getAttribute("data-root") || "";
  var pageKey = docEl.getAttribute("data-page") || "home";
  var UI = D.ui[lang];
  var state = { topic: "all", year: "all" };
  var EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- Small helpers ---------- */
  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $all(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function icon(name, extraClass) {
    return (
      '<svg class="icon' +
      (extraClass ? " " + extraClass : "") +
      '" aria-hidden="true" focusable="false"><use href="#icon-' +
      name +
      '"></use></svg>'
    );
  }

  function t(value) {
    if (value == null) {
      return "";
    }
    if (typeof value === "string" || Array.isArray(value)) {
      return value;
    }
    return value[lang] != null ? value[lang] : value.zh || "";
  }

  function closestEl(element, selector) {
    var node = element;
    while (node && node.nodeType === 1) {
      if (node.matches && node.matches(selector)) {
        return node;
      }
      node = node.parentElement;
    }
    return null;
  }

  function fullPath(targetLang, key) {
    return (targetLang === "en" ? "en/" : "") + (key === "home" ? "" : key + "/");
  }

  function pageUrl(key, targetLang) {
    var nextLang = targetLang || lang;
    if (nextLang === lang && key === pageKey) {
      return "./";
    }
    return root + fullPath(nextLang, key);
  }

  function findResearch(id) {
    for (var i = 0; i < D.research.length; i += 1) {
      if (D.research[i].id === id) {
        return D.research[i];
      }
    }
    return null;
  }

  function topicTitle(id) {
    var theme = findResearch(id);
    return theme ? t(theme.title) : id;
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;

  function showToast(message) {
    var el = document.getElementById("toast");
    if (!el) {
      return;
    }
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2400);
  }

  /* ---------- Copy to clipboard ---------- */
  function flashButton(button, label) {
    if (!button) {
      return;
    }
    var original = button.innerHTML;
    var textEl = button.querySelector("span");
    if (textEl) {
      textEl.textContent = label;
    } else {
      button.textContent = label;
    }
    window.setTimeout(function () {
      button.innerHTML = original;
    }, 1800);
  }

  function copyText(text, okMessage, failMessage, button) {
    function finish(ok) {
      showToast(ok ? okMessage : failMessage);
      if (ok) {
        flashButton(button, UI.copied);
      }
    }

    function fallback() {
      var area = document.createElement("textarea");
      var ok = false;
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.left = "0";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.focus();
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(area);
      finish(ok);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          finish(true);
        },
        fallback
      );
    } else {
      fallback();
    }
  }

  /* ---------- Demo banner ---------- */
  function initDemo() {
    var banner = document.getElementById("demo-banner");
    if (!D.meta.demo) {
      $all("[data-demo-only]").forEach(function (el) {
        el.hidden = true;
      });
      if (banner) {
        banner.hidden = true;
      }
      return;
    }
    if (!banner) {
      return;
    }
    var dismissed = false;
    try {
      dismissed = window.localStorage.getItem("academic-demo-dismissed") === "1";
    } catch (error) {
      dismissed = false;
    }
    if (dismissed) {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;
    var close = banner.querySelector("[data-demo-close]");
    if (close) {
      close.addEventListener("click", function () {
        banner.hidden = true;
        try {
          window.localStorage.setItem("academic-demo-dismissed", "1");
        } catch (error) {
          /* ignore */
        }
      });
    }
  }

  /* ---------- Social links ---------- */
  function socialHref(social) {
    return social.id === "email" ? "mailto:" + D.profile.email : social.url;
  }

  function renderSocials() {
    $all("[data-socials]").forEach(function (box) {
      var variant = box.getAttribute("data-socials");
      box.innerHTML = D.socials
        .map(function (social) {
          var label = esc(t(social.label));
          var href = esc(socialHref(social));
          var isEmail = social.id === "email";
          var target = isEmail ? "" : ' target="_blank" rel="noopener noreferrer"';
          if (variant === "cards") {
            var handle = isEmail ? D.profile.email : t(social.handle);
            return (
              '<a class="social-card" href="' +
              href +
              '"' +
              target +
              ">" +
              '<span class="social-card-icon">' +
              icon(social.icon) +
              "</span>" +
              '<span class="social-card-text"><span class="social-card-label">' +
              label +
              '</span><span class="social-card-handle">' +
              esc(handle) +
              "</span></span>" +
              icon("arrow-up-right", "social-card-arrow") +
              "</a>"
            );
          }
          return (
            '<a class="social-icon" href="' +
            href +
            '"' +
            target +
            ' aria-label="' +
            label +
            '" title="' +
            label +
            '">' +
            icon(social.icon) +
            "</a>"
          );
        })
        .join("");
    });
  }

  /* ---------- Profile bindings & research sections (data.js → DOM) ---------- */
  function applyBindings() {
    var profile = D.profile;
    $all("[data-bind]").forEach(function (el) {
      var key = el.getAttribute("data-bind") || "";
      if (key.indexOf("profile.") === 0) {
        var prop = key.slice("profile.".length);
        if (profile[prop] != null) {
          el.textContent = t(profile[prop]);
        }
      }
    });
    $all("[data-bind-email]").forEach(function (el) {
      el.textContent = profile.email;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + profile.email);
      }
    });
    $all("[data-bind-office]").forEach(function (el) {
      el.textContent = t(profile.office) + " · " + t(profile.location);
    });
    $all("[data-bind-monogram]").forEach(function (el) {
      el.textContent = profile.monogram || "";
    });
    $all("[data-interests]").forEach(function (box) {
      box.innerHTML = profile.interests
        .map(function (item) {
          return '<span class="chip">' + esc(t(item)) + "</span>";
        })
        .join("");
    });
    $all("[data-contact-form]").forEach(function (form) {
      form.setAttribute("action", "mailto:" + profile.email);
    });
  }

  function renderFocus() {
    var box = $("[data-focus-grid]");
    if (!box) {
      return;
    }
    box.innerHTML = D.research
      .map(function (theme, index) {
        var keywords = (t(theme.keywords) || [])
          .slice(0, 3)
          .map(function (keyword) {
            return '<span class="chip">' + esc(keyword) + "</span>";
          })
          .join("");
        return (
          '<article class="focus-card">' +
          '<div class="focus-top"><span class="focus-icon">' +
          icon(theme.icon) +
          '</span><span class="focus-index">0' +
          (index + 1) +
          "</span></div>" +
          "<h3>" +
          esc(t(theme.title)) +
          "</h3>" +
          "<p>" +
          esc(t(theme.cardText)) +
          "</p>" +
          '<div class="chip-row">' +
          keywords +
          "</div>" +
          '<a class="focus-link" href="' +
          pageUrl("research") +
          "#" +
          esc(theme.id) +
          '">' +
          esc(UI.focusLink) +
          " " +
          icon("arrow-right") +
          "</a></article>"
        );
      })
      .join("");
  }

  function renderResearchThemes() {
    var container = $("[data-research-themes]");
    if (!container) {
      return;
    }
    var labels = UI.research;
    var anchors = $("[data-theme-anchors]");
    if (anchors) {
      anchors.innerHTML = D.research
        .map(function (theme, index) {
          return (
            '<a class="anchor-chip" href="#' +
            esc(theme.id) +
            '"><span>0' +
            (index + 1) +
            "</span>" +
            esc(t(theme.title)) +
            "</a>"
          );
        })
        .join("");
    }
    container.innerHTML = D.research
      .map(function (theme, index) {
        var questions = theme.questions
          .map(function (question) {
            return "<li>" + esc(t(question)) + "</li>";
          })
          .join("");
        var keywords = (t(theme.keywords) || [])
          .map(function (keyword) {
            return '<span class="chip">' + esc(keyword) + "</span>";
          })
          .join("");
        var figure = theme.figure;
        return (
          '<section class="theme-block' +
          (index % 2 === 1 ? " is-reversed" : "") +
          '" id="' +
          esc(theme.id) +
          '" aria-labelledby="' +
          esc(theme.id) +
          '-title">' +
          '<div class="container"><div class="theme-grid">' +
          '<div class="theme-text" data-reveal>' +
          '<div class="theme-kicker"><span class="theme-number">0' +
          (index + 1) +
          '</span><span class="theme-label">' +
          esc(t(theme.label)) +
          "</span></div>" +
          '<h2 class="theme-title" id="' +
          esc(theme.id) +
          '-title">' +
          esc(t(theme.title)) +
          "</h2>" +
          '<p class="theme-summary">' +
          esc(t(theme.summary)) +
          "</p>" +
          '<h3 class="subhead">' +
          esc(labels.questions) +
          '</h3><ul class="question-list">' +
          questions +
          "</ul>" +
          '<div class="meta-grid"><div class="meta-card"><h4>' +
          esc(labels.methods) +
          "</h4><p>" +
          esc(t(theme.methods)) +
          '</p></div><div class="meta-card"><h4>' +
          esc(labels.scale) +
          "</h4><p>" +
          esc(t(theme.scale)) +
          "</p></div></div>" +
          '<div class="keyword-row">' +
          keywords +
          "</div>" +
          '<div class="theme-pubs"><h3 class="subhead">' +
          esc(labels.selectedPubs) +
          '</h3><ol class="pub-list" data-pub-list data-variant="compact" data-theme="' +
          esc(theme.id) +
          '" data-limit="2" data-list-id="theme-' +
          esc(theme.id) +
          '"></ol></div>' +
          "</div>" +
          '<div class="theme-media" data-reveal><figure class="figure-card"><img src="' +
          root +
          "assets/img/" +
          esc(figure.src) +
          '" alt="' +
          esc(t(figure.alt)) +
          '" width="1200" height="800"><figcaption><strong>' +
          esc(labels.figure) +
          " " +
          (index + 1) +
          ".</strong> " +
          esc(t(figure.caption)) +
          "</figcaption></figure></div>" +
          "</div></div></section>"
        );
      })
      .join("");
  }

  function renderVision() {
    var quoteEl = $("[data-vision-quote]");
    var pillarsEl = $("[data-vision-pillars]");
    if (!quoteEl && !pillarsEl) {
      return;
    }
    if (quoteEl) {
      quoteEl.textContent = "“" + t(D.vision.quote) + "”";
    }
    if (pillarsEl) {
      pillarsEl.innerHTML = D.vision.pillars
        .map(function (pillar, index) {
          return (
            '<div class="vision-pillar"><span class="vision-num">0' +
            (index + 1) +
            "</span><h3>" +
            esc(t(pillar.title)) +
            "</h3><p>" +
            esc(t(pillar.text)) +
            "</p></div>"
          );
        })
        .join("");
    }
  }

  /* ---------- Publications ---------- */
  function formatAuthors(pub) {
    var separator = lang === "zh" ? "、" : ", ";
    return pub.authors
      .map(function (author) {
        return '<span class="' + (author.self ? "is-self" : "") + '">' + esc(t(author.name)) + "</span>";
      })
      .join(separator);
  }

  function formatVenue(pub) {
    var tail = [];
    if (pub.volume) {
      tail.push(esc(pub.volume));
    }
    if (pub.pages) {
      tail.push(esc(pub.pages));
    }
    var left = "<em>" + esc(t(pub.venue)) + "</em>" + (tail.length ? ", " + tail.join(", ") : "");
    var month = t(pub.month);
    var dateLabel = lang === "zh" ? pub.year + " 年 " + month : [month, pub.year].filter(Boolean).join(" ");
    return left + " · " + esc(dateLabel);
  }

  function buildPubItem(pub, options) {
    var uid = options.uid + "-" + pub.id;
    var title = esc(t(pub.title));
    var titleHtml = pub.doi
      ? '<a href="' + esc(pub.doi) + '" target="_blank" rel="noopener noreferrer">' + title + "</a>"
      : title;

    var actions = [];
    if (pub.doi) {
      actions.push(
        '<a class="pub-btn is-primary" href="' +
          esc(pub.doi) +
          '" target="_blank" rel="noopener noreferrer">DOI ' +
          icon("arrow-up-right") +
          "</a>"
      );
    }
    if (options.variant === "full" && pub.pdf) {
      actions.push(
        '<a class="pub-btn" href="' +
          esc(pub.pdf) +
          '" target="_blank" rel="noopener noreferrer">' +
          icon("file-text") +
          " PDF</a>"
      );
    }
    if (options.variant === "full" && pub.code) {
      actions.push(
        '<a class="pub-btn" href="' +
          esc(pub.code) +
          '" target="_blank" rel="noopener noreferrer">' +
          icon("code") +
          " Code</a>"
      );
    }
    if (pub.bibtex) {
      actions.push(
        '<button class="pub-btn" type="button" data-bib-toggle aria-expanded="false" aria-controls="' +
          uid +
          '-bib">' +
          icon("book") +
          " BibTeX " +
          icon("chevron-down", "pub-btn-chevron") +
          "</button>"
      );
    }

    var topicsHtml = "";
    if (options.variant === "full" && pub.topics && pub.topics.length) {
      topicsHtml =
        '<div class="pub-topics">' +
        pub.topics
          .map(function (id) {
            return '<span class="pub-topic">' + esc(topicTitle(id)) + "</span>";
          })
          .join("") +
        "</div>";
    }

    var bibHtml = "";
    if (pub.bibtex) {
      bibHtml =
        '<div class="bib-panel" id="' +
        uid +
        '-bib" hidden>' +
        '<div class="bib-head"><span>BibTeX</span><button class="bib-copy" type="button" data-bib-copy>' +
        icon("copy") +
        "<span>" +
        esc(UI.bibCopy) +
        "</span></button></div>" +
        "<pre><code>" +
        esc(pub.bibtex) +
        "</code></pre></div>";
    }

    return (
      '<li class="pub-item"' +
      (options.withId ? ' id="pub-' + esc(pub.id) + '"' : "") +
      ' data-pub-id="' +
      esc(pub.id) +
      '" data-year="' +
      esc(pub.year) +
      '" data-topics="' +
      esc((pub.topics || []).join(" ")) +
      '">' +
      '<div><span class="pub-badge' +
      (pub.featured ? " is-featured" : "") +
      '">' +
      esc(pub.badge) +
      "</span></div>" +
      '<div class="pub-body">' +
      '<h3 class="pub-title">' +
      titleHtml +
      "</h3>" +
      '<p class="pub-authors">' +
      formatAuthors(pub) +
      "</p>" +
      '<p class="pub-venue">' +
      formatVenue(pub) +
      "</p>" +
      topicsHtml +
      '<div class="pub-actions">' +
      actions.join("") +
      "</div>" +
      bibHtml +
      "</div></li>"
    );
  }

  function sortedPublications() {
    return D.publications.slice().sort(function (a, b) {
      return b.year - a.year;
    });
  }

  function renderPublications() {
    $all("[data-pub-list]").forEach(function (list) {
      var variant = list.getAttribute("data-variant") || "compact";
      var limit = parseInt(list.getAttribute("data-limit") || "0", 10);
      var themeId = list.getAttribute("data-theme");
      var featuredOnly = list.getAttribute("data-featured-only") === "true";
      var listId = list.getAttribute("data-list-id") || "list";
      var pubs = sortedPublications();

      if (featuredOnly) {
        pubs = pubs.filter(function (pub) {
          return pub.featured;
        });
      }
      if (themeId) {
        pubs = pubs.filter(function (pub) {
          return (pub.selectedIn || []).indexOf(themeId) !== -1;
        });
      }
      if (limit > 0) {
        pubs = pubs.slice(0, limit);
      }

      list.innerHTML = pubs
        .map(function (pub) {
          return buildPubItem(pub, {
            variant: variant,
            uid: listId,
            withId: variant === "full"
          });
        })
        .join("");
    });
  }

  function updatePubStats() {
    var pubs = D.publications;
    var totalEl = $('[data-pub-stat="total"]');
    var yearsEl = $('[data-pub-stat="years"]');
    var codeEl = $('[data-pub-stat="code"]');
    if (totalEl) {
      totalEl.textContent = String(pubs.length);
    }
    if (yearsEl && pubs.length) {
      var years = pubs.map(function (pub) {
        return Number(pub.year);
      });
      yearsEl.textContent = Math.min.apply(null, years) + "–" + Math.max.apply(null, years);
    }
    if (codeEl) {
      codeEl.textContent = String(
        pubs.filter(function (pub) {
          return pub.code;
        }).length
      );
    }
  }

  function initPublicationFilters() {
    var list = $('[data-pub-list][data-variant="full"]');
    if (!list) {
      return;
    }
    var items = $all(".pub-item", list);
    var total = items.length;
    var topicButtons = $all("[data-filter-topic]");
    var yearSelect = document.getElementById("pub-year");
    var resetButton = document.getElementById("pub-reset");
    var countEl = $("[data-pub-count]");
    var emptyEl = document.getElementById("pub-empty");

    // Build the year menu from the data so newly added years need no HTML edits.
    if (yearSelect) {
      var allLabel = yearSelect.getAttribute("data-all-label") || "All";
      var yearValues = [];
      items.forEach(function (item) {
        var yearValue = item.getAttribute("data-year");
        if (yearValue && yearValues.indexOf(yearValue) === -1) {
          yearValues.push(yearValue);
        }
      });
      yearValues.sort(function (a, b) {
        return Number(b) - Number(a);
      });
      yearSelect.innerHTML =
        '<option value="all">' +
        esc(allLabel) +
        "</option>" +
        yearValues
          .map(function (yearValue) {
            return '<option value="' + esc(yearValue) + '">' + esc(yearValue) + "</option>";
          })
          .join("");
    }

    function applyFilters() {
      var shown = 0;
      items.forEach(function (item) {
        var topics = (item.getAttribute("data-topics") || "").split(" ");
        var year = item.getAttribute("data-year");
        var matchesTopic = state.topic === "all" || topics.indexOf(state.topic) !== -1;
        var matchesYear = state.year === "all" || year === state.year;
        var visible = matchesTopic && matchesYear;
        item.hidden = !visible;
        if (visible) {
          shown += 1;
        }
      });
      topicButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", button.getAttribute("data-filter-topic") === state.topic ? "true" : "false");
      });
      if (yearSelect) {
        yearSelect.value = state.year;
      }
      if (countEl) {
        countEl.textContent = UI.pubShown.replace("{shown}", shown).replace("{total}", total);
      }
      if (emptyEl) {
        emptyEl.hidden = shown !== 0;
      }
    }

    topicButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.topic = button.getAttribute("data-filter-topic") || "all";
        applyFilters();
      });
    });
    if (yearSelect) {
      yearSelect.addEventListener("change", function () {
        state.year = yearSelect.value;
        applyFilters();
      });
    }
    if (resetButton) {
      resetButton.addEventListener("click", function () {
        state.topic = "all";
        state.year = "all";
        applyFilters();
      });
    }

    applyFilters();

    var params = new URLSearchParams(window.location.search);
    var pubId = params.get("pub");
    if (pubId) {
      var target = document.getElementById("pub-" + pubId);
      if (target) {
        state.topic = "all";
        state.year = "all";
        applyFilters();
        target.classList.add("is-highlight");
        window.setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 140);
      }
    }
  }

  function initPublicationActions() {
    document.addEventListener("click", function (event) {
      var toggle = closestEl(event.target, "[data-bib-toggle]");
      if (toggle) {
        var panel = document.getElementById(toggle.getAttribute("aria-controls"));
        if (panel) {
          var isOpen = toggle.getAttribute("aria-expanded") === "true";
          toggle.setAttribute("aria-expanded", String(!isOpen));
          panel.hidden = isOpen;
        }
        return;
      }

      var copyBib = closestEl(event.target, "[data-bib-copy]");
      if (copyBib) {
        var bibPanel = closestEl(copyBib, ".bib-panel");
        var code = bibPanel ? bibPanel.querySelector("code") : null;
        if (code) {
          copyText(code.textContent, UI.bibCopied, UI.bibCopyFail, copyBib);
        }
        return;
      }

      var copyEmail = closestEl(event.target, "[data-copy-email]");
      if (copyEmail) {
        copyText(D.profile.email, UI.emailCopied, UI.bibCopyFail, copyEmail);
      }
    });
  }

  /* ---------- News ---------- */
  function parseDate(dateString) {
    var parts = String(dateString).split("-");
    return {
      year: parseInt(parts[0], 10),
      month: parseInt(parts[1], 10),
      day: parseInt(parts[2], 10)
    };
  }

  function pad(number) {
    return number < 10 ? "0" + number : String(number);
  }

  function formatNewsDate(item, mode) {
    var date = parseDate(item.date);
    var monthName = EN_MONTHS[date.month - 1] || "";
    if (mode === "compact") {
      return lang === "zh"
        ? date.year + "." + pad(date.month) + "." + pad(date.day)
        : monthName + " " + pad(date.day) + ", " + date.year;
    }
    return lang === "zh" ? date.month + " 月 " + date.day + " 日" : monthName + " " + date.day;
  }

  function newsTextHtml(item) {
    var text = esc(t(item.text));
    if (item.link) {
      text +=
        ' <a class="news-more" href="' +
        esc(item.link) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(UI.readMore) +
        icon("arrow-up-right") +
        "</a>";
    }
    return text;
  }

  function renderNews() {
    $all("[data-news-list]").forEach(function (box) {
      var variant = box.getAttribute("data-variant") || "compact";
      var limit = parseInt(box.getAttribute("data-limit") || "0", 10);
      var items = D.news.slice().sort(function (a, b) {
        if (a.date < b.date) {
          return 1;
        }
        if (a.date > b.date) {
          return -1;
        }
        return 0;
      });
      if (limit > 0) {
        items = items.slice(0, limit);
      }

      if (variant === "compact") {
        box.innerHTML = items
          .map(function (item) {
            return (
              '<li class="news-item">' +
              '<time class="news-date" datetime="' +
              esc(item.date) +
              '">' +
              esc(formatNewsDate(item, "compact")) +
              "</time>" +
              '<div class="news-body"><span class="news-tag" data-tag="' +
              esc(item.tag) +
              '">' +
              esc(UI.tags[item.tag] || item.tag) +
              '</span><p class="news-text">' +
              newsTextHtml(item) +
              "</p></div></li>"
            );
          })
          .join("");
        return;
      }

      var groups = [];
      var byYear = {};
      items.forEach(function (item) {
        var year = item.date.slice(0, 4);
        if (!byYear[year]) {
          byYear[year] = { year: year, items: [] };
          groups.push(byYear[year]);
        }
        byYear[year].items.push(item);
      });

      box.innerHTML = groups
        .map(function (group) {
          var rows = group.items
            .map(function (item) {
              return (
                '<li class="timeline-item" id="' +
                esc(item.id) +
                '">' +
                '<div class="timeline-date"><time datetime="' +
                esc(item.date) +
                '">' +
                esc(formatNewsDate(item, "long")) +
                '</time><span class="news-tag" data-tag="' +
                esc(item.tag) +
                '">' +
                esc(UI.tags[item.tag] || item.tag) +
                "</span></div>" +
                '<p class="timeline-text">' +
                newsTextHtml(item) +
                "</p></li>"
              );
            })
            .join("");
          return (
            '<section class="news-year-group" aria-label="' +
            esc(group.year) +
            '"><div class="news-year">' +
            esc(group.year) +
            "<small>" +
            esc(UI.newsCount.replace("{n}", group.items.length)) +
            '</small></div><ol class="timeline">' +
            rows +
            "</ol></section>"
          );
        })
        .join("");
    });
  }

  /* ---------- Teaching ---------- */
  function renderTeaching() {
    var courseBox = $("[data-course-list]");
    if (courseBox) {
      courseBox.innerHTML = D.teaching.courses
        .map(function (course) {
          var tags = (t(course.tags) || [])
            .map(function (tag) {
              return '<span class="chip">' + esc(tag) + "</span>";
            })
            .join("");
          return (
            '<article class="course-card" id="course-' +
            esc(course.id) +
            '">' +
            '<div class="course-top"><span class="course-code">' +
            esc(course.code) +
            '</span><span class="course-level">' +
            esc(t(course.level)) +
            "</span></div>" +
            "<h3>" +
            esc(t(course.title)) +
            "</h3>" +
            "<p>" +
            esc(t(course.description)) +
            "</p>" +
            '<ul class="course-meta"><li>' +
            icon("users") +
            esc(t(course.role)) +
            "</li><li>" +
            icon("calendar") +
            esc(t(course.term)) +
            "</li></ul>" +
            '<div class="chip-row">' +
            tags +
            "</div></article>"
          );
        })
        .join("");
    }

    var lectureBox = $("[data-lecture-list]");
    if (lectureBox) {
      lectureBox.innerHTML = D.teaching.lectures
        .map(function (lecture) {
          return (
            '<li class="lecture-item"><span class="lecture-year">' +
            esc(lecture.year) +
            '</span><div><h3 class="lecture-title">' +
            esc(t(lecture.title)) +
            '</h3><p class="lecture-venue">' +
            esc(t(lecture.venue)) +
            "</p></div></li>"
          );
        })
        .join("");
    }
  }

  /* ---------- Contact form (opens the visitor's email client) ---------- */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (typeof form.reportValidity === "function" && !form.reportValidity()) {
        return;
      }
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var subject = String(data.get("subject") || "").trim();
      var message = String(data.get("message") || "").trim();
      var body = message + "\n\n—\n" + name + (email ? " <" + email + ">" : "");
      var href =
        "mailto:" +
        D.profile.email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      showToast(UI.mailOpened);
      window.location.href = href;
    });
  }

  /* ---------- Site search ---------- */
  function buildSearchIndex() {
    var index = [];

    (D.pages[lang] || []).forEach(function (page) {
      index.push({
        type: "page",
        icon: page.icon || "file-text",
        title: page.title,
        desc: page.desc,
        keywords: page.title + " " + page.desc,
        url: pageUrl(page.key)
      });
    });

    D.research.forEach(function (theme) {
      index.push({
        type: "research",
        icon: theme.icon,
        title: t(theme.title),
        desc: t(theme.cardText),
        keywords: [t(theme.title), t(theme.cardText), t(theme.summary), (t(theme.keywords) || []).join(" ")].join(" "),
        url: pageUrl("research") + "#" + theme.id
      });
    });

    D.publications.forEach(function (pub) {
      index.push({
        type: "publication",
        icon: "book",
        title: t(pub.title),
        desc:
          pub.authors
            .map(function (author) {
              return t(author.name);
            })
            .join(lang === "zh" ? "、" : ", ") +
          " · " +
          t(pub.venue) +
          " · " +
          pub.year,
        keywords: [
          t(pub.title),
          t(pub.venue),
          pub.badge,
          pub.year,
          pub.authors
            .map(function (author) {
              return t(author.name);
            })
            .join(" "),
          (pub.topics || []).map(topicTitle).join(" ")
        ].join(" "),
        url: pageUrl("publications") + "?pub=" + encodeURIComponent(pub.id) + "#pub-" + pub.id
      });
    });

    D.news.forEach(function (item) {
      index.push({
        type: "news",
        icon: "calendar",
        title: t(item.text),
        desc: formatNewsDate(item, "compact") + " · " + (UI.tags[item.tag] || item.tag),
        keywords: t(item.text) + " " + (UI.tags[item.tag] || item.tag) + " " + item.date,
        url: pageUrl("news") + "#" + item.id
      });
    });

    D.teaching.courses.forEach(function (course) {
      index.push({
        type: "course",
        icon: "book",
        title: t(course.title),
        desc: course.code + " · " + t(course.level) + " · " + t(course.role),
        keywords: [t(course.title), t(course.description), course.code, (t(course.tags) || []).join(" ")].join(" "),
        url: pageUrl("teaching") + "#course-" + course.id
      });
    });

    return index;
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlight(text, tokens) {
    var source = String(text || "");
    var clean = tokens
      .filter(Boolean)
      .map(escapeRegExp)
      .sort(function (a, b) {
        return b.length - a.length;
      });
    if (!clean.length) {
      return esc(source);
    }
    var matcher = new RegExp("(" + clean.join("|") + ")", "gi");
    return source
      .split(matcher)
      .map(function (part, index) {
        return index % 2 === 1 ? "<mark>" + esc(part) + "</mark>" : esc(part);
      })
      .join("");
  }

  function initSearch() {
    var overlay = document.getElementById("search-overlay");
    var input = document.getElementById("search-input");
    var resultsEl = document.getElementById("search-results");
    var hintEl = document.getElementById("search-hint");
    var keysEl = document.getElementById("search-keys");
    if (!overlay || !input || !resultsEl) {
      return;
    }

    var index = buildSearchIndex();
    var currentResults = [];
    var activeIndex = -1;
    var lastFocused = null;

    input.setAttribute("placeholder", UI.search.placeholder);
    input.setAttribute("aria-label", UI.search.placeholder);
    if (/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "")) {
      $all(".search-trigger kbd").forEach(function (kbd) {
        kbd.textContent = "⌘ K";
      });
      var searchTrigger = $(".search-trigger");
      if (searchTrigger) {
        searchTrigger.setAttribute("title", (searchTrigger.getAttribute("title") || UI.search.trigger).replace("Ctrl K", "⌘ K"));
      }
    }
    if (hintEl) {
      hintEl.textContent = UI.search.hint;
    }
    if (keysEl) {
      keysEl.textContent = UI.search.keys;
    }

    function search(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        return index
          .filter(function (item) {
            return item.type === "page" || item.type === "research";
          })
          .slice(0, 9);
      }
      var tokens = q.split(/\s+/).filter(Boolean);
      var scored = [];
      index.forEach(function (item) {
        var title = item.title.toLowerCase();
        var desc = item.desc.toLowerCase();
        var keys = item.keywords.toLowerCase();
        var haystack = title + " " + desc + " " + keys;
        var matchesAll = tokens.every(function (token) {
          return haystack.indexOf(token) !== -1;
        });
        if (!matchesAll) {
          return;
        }
        var score = 0;
        if (title.indexOf(q) !== -1) {
          score += 12;
        }
        tokens.forEach(function (token) {
          if (title.indexOf(token) !== -1) {
            score += 4;
          } else if (keys.indexOf(token) !== -1) {
            score += 2;
          } else {
            score += 1;
          }
        });
        if (item.type === "page") {
          score += 1;
        }
        scored.push({ item: item, score: score });
      });
      scored.sort(function (a, b) {
        return b.score - a.score;
      });
      return scored.slice(0, 10).map(function (entry) {
        return entry.item;
      });
    }

    function setActive(nextIndex) {
      var links = $all(".search-result", resultsEl);
      if (!links.length) {
        activeIndex = -1;
        input.removeAttribute("aria-activedescendant");
        return;
      }
      activeIndex = (nextIndex + links.length) % links.length;
      links.forEach(function (link, index) {
        var active = index === activeIndex;
        link.classList.toggle("is-active", active);
        link.setAttribute("aria-selected", String(active));
        if (active) {
          input.setAttribute("aria-activedescendant", link.id);
          if (link.scrollIntoView) {
            link.scrollIntoView({ block: "nearest" });
          }
        }
      });
    }

    function updateResults() {
      var query = input.value;
      var tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
      currentResults = search(query);
      if (!currentResults.length) {
        resultsEl.innerHTML =
          '<div class="search-empty">' +
          icon("search") +
          "<strong>" +
          esc(UI.search.emptyTitle) +
          "</strong>" +
          esc(UI.search.emptyText) +
          "</div>";
        activeIndex = -1;
        input.removeAttribute("aria-activedescendant");
        return;
      }
      resultsEl.innerHTML = currentResults
        .map(function (item, index) {
          return (
            '<a class="search-result' +
            (index === 0 ? " is-active" : "") +
            '" role="option" id="search-result-' +
            index +
            '" aria-selected="' +
            (index === 0 ? "true" : "false") +
            '" href="' +
            esc(item.url) +
            '" data-index="' +
            index +
            '"><span class="search-result-icon">' +
            icon(item.icon || "file-text") +
            '</span><span class="search-result-main"><span class="search-result-title">' +
            highlight(item.title, tokens) +
            '</span><span class="search-result-desc">' +
            highlight(item.desc, tokens) +
            '</span></span><span class="search-result-type">' +
            esc(UI.search.types[item.type] || item.type) +
            "</span></a>"
          );
        })
        .join("");
      activeIndex = 0;
      input.setAttribute("aria-activedescendant", "search-result-0");
    }

    function openSearch() {
      lastFocused = document.activeElement;
      var header = $(".site-header");
      var navToggle = document.getElementById("nav-toggle");
      if (header) {
        header.classList.remove("is-nav-open");
      }
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
      }
      document.body.classList.remove("nav-open");
      overlay.hidden = false;
      document.body.classList.add("search-open");
      input.value = "";
      updateResults();
      resultsEl.scrollTop = 0;
      window.setTimeout(function () {
        input.focus();
      }, 30);
    }

    function closeSearch() {
      if (overlay.hidden) {
        return;
      }
      overlay.hidden = true;
      document.body.classList.remove("search-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    $all("[data-search-open]").forEach(function (button) {
      button.addEventListener("click", openSearch);
    });
    $all("[data-search-close]").forEach(function (button) {
      button.addEventListener("click", closeSearch);
    });

    input.addEventListener("input", updateResults);

    overlay.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSearch();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(activeIndex + 1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(activeIndex - 1);
        return;
      }
      if (event.key === "Enter") {
        var activeLink = $(".search-result.is-active", resultsEl);
        if (activeLink) {
          event.preventDefault();
          activeLink.click();
        }
        return;
      }
      if (event.key === "Tab") {
        var focusable = $all("input, button, a[href]", overlay).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!focusable.length) {
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) {
        closeSearch();
      }
    });

    resultsEl.addEventListener("mousemove", function (event) {
      var link = closestEl(event.target, ".search-result");
      if (link) {
        var index = parseInt(link.getAttribute("data-index"), 10);
        if (!isNaN(index) && index !== activeIndex) {
          setActive(index);
        }
      }
    });

    resultsEl.addEventListener("click", function (event) {
      // Close the overlay without stealing focus back to the trigger, so the
      // browser can follow the result link (including same-page anchors).
      if (closestEl(event.target, ".search-result")) {
        overlay.hidden = true;
        document.body.classList.remove("search-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      var isK = event.key && event.key.toLowerCase() === "k";
      if (isK && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (overlay.hidden) {
          openSearch();
        } else {
          closeSearch();
        }
      } else if (event.key === "Escape" && !overlay.hidden) {
        closeSearch();
      }
    });
  }

  /* ---------- Footer year & dynamic anchors ---------- */
  function initFooterYear() {
    var year = String(new Date().getFullYear());
    $all("[data-current-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  function scrollToDynamicHash() {
    var hash = window.location.hash;
    if (!hash || (hash.indexOf("#news-") !== 0 && hash.indexOf("#course-") !== 0)) {
      return;
    }
    var target = document.getElementById(hash.slice(1));
    if (!target) {
      return;
    }
    window.setTimeout(function () {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
  }

  /* ---------- Boot ---------- */
  function init() {
    initDemo();
    applyBindings();
    renderFocus();
    renderResearchThemes();
    renderVision();
    renderSocials();
    renderPublications();
    updatePubStats();
    initPublicationFilters();
    initPublicationActions();
    renderNews();
    renderTeaching();
    initContactForm();
    initSearch();
    initFooterYear();
    scrollToDynamicHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.SiteApp = { toast: showToast, copyText: copyText };
})();

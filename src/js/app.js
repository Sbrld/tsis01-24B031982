(function () {
  "use strict";

  var LANG_STORAGE_KEY = "portfolio_lang";
  var THEME_STORAGE_KEY = "portfolio_theme";
  var SUPPORTED_LANGS = ["kk", "ru", "en"];
  var SUPPORTED_THEMES = ["dark", "light"];
  var DEFAULT_LANG = "en";
  var DEFAULT_THEME = "dark";
  var DESKTOP_MQ = "(min-width: 960px)";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var FIELD_ORDER = ["name", "email", "message"];
  var FIELD_LIMITS = { name: 80, email: 254, message: 2000 };
  var SPY_IDS = ["intro", "skills", "projects", "education", "subjects", "activities", "plans", "contact", "privacy"];

  var translations = window.PORTFOLIO_I18N || {};
  var currentLang = DEFAULT_LANG;
  var currentTheme = DEFAULT_THEME;
  var activeCluster = "all";
  var activePipelineStage = 0;
  var cliEntries = [{ cmd: "whoami", type: "whoami" }];
  var gradientField = null;
  var embeddingSpace = null;
  var commandPalette = null;
  var toastTimer = null;

  var formState = {
    errors: { name: null, email: null, message: null },
    hasInvalidSubmit: false,
    lastValidDraft: null,
    copyResetTimer: null
  };

  function getByPath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split(".");
    var cursor = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cursor && Object.prototype.hasOwnProperty.call(cursor, parts[i])) {
        cursor = cursor[parts[i]];
      } else {
        return undefined;
      }
    }
    return cursor;
  }

  function t(key) {
    var dict = translations[currentLang] || translations[DEFAULT_LANG];
    var val = getByPath(dict, key);
    if (typeof val === "string") return val;
    var fallback = getByPath(translations[DEFAULT_LANG], key);
    return typeof fallback === "string" ? fallback : key;
  }

  function readStorage(key, allowed, fallback) {
    try {
      var saved = window.localStorage.getItem(key);
      if (saved && allowed.indexOf(saved) !== -1) return saved;
    } catch (_) {
      // Ignore restricted storage
    }
    return fallback;
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
      toastTimer = null;
    }, 3200);
  }

  function copyText(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onDone) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "sr-only";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (_) {
      // Clipboard unavailable
    }
    document.body.removeChild(area);
  }

  function syncThemeButton() {
    var themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;
    var label = t(currentTheme === "light" ? "theme.switchToDark" : "theme.switchToLight");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  function setTheme(theme, persist) {
    if (SUPPORTED_THEMES.indexOf(theme) === -1) return;
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", currentTheme);
    syncThemeButton();
    if (gradientField && gradientField.setTheme) gradientField.setTheme(currentTheme);
    if (embeddingSpace && embeddingSpace.setTheme) embeddingSpace.setTheme(currentTheme);
    if (persist !== false) writeStorage(THEME_STORAGE_KEY, currentTheme);
  }

  function setupThemeToggle() {
    var themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;
    themeBtn.addEventListener("click", function () {
      setTheme(currentTheme === "dark" ? "light" : "dark", true);
    });
  }

  function formatMetricValue(el, num) {
    var prefix = el.getAttribute("data-count-prefix") || "";
    var suffix = el.getAttribute("data-count-suffix") || "";
    var formatted = num < 1000
      ? String(num)
      : (currentLang === "en" ? num.toLocaleString("en-US") : String(num).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0"));
    return prefix + formatted + suffix;
  }

  function updateMetricFormatting() {
    var metricEls = document.querySelectorAll(".metric-value[data-count-target]");
    for (var i = 0; i < metricEls.length; i++) {
      var target = Number(metricEls[i].getAttribute("data-count-target"));
      if (metricEls[i].dataset.counted === "true") {
        metricEls[i].textContent = formatMetricValue(metricEls[i], target);
      }
    }
  }

  function renderPipelineDetail() {
    var nodes = document.querySelectorAll(".pipeline-node[data-stage]");
    var labelEl = document.getElementById("pipeline-detail-label");
    var textEl = document.getElementById("pipeline-detail-text");
    if (!nodes.length) return;

    for (var i = 0; i < nodes.length; i++) {
      var idx = Number(nodes[i].getAttribute("data-stage"));
      var active = idx === activePipelineStage;
      nodes[i].classList.toggle("is-active", active);
      nodes[i].setAttribute("aria-pressed", String(active));
    }

    var prefix = "0" + (activePipelineStage + 1) + " · ";
    if (labelEl) {
      labelEl.textContent = prefix + t("pipeline.s" + activePipelineStage + "Title");
    }
    if (textEl) {
      textEl.textContent = t("pipeline.s" + activePipelineStage + "Detail");
    }
  }

  function setupPipeline() {
    var nodes = document.querySelectorAll(".pipeline-node[data-stage]");
    for (var i = 0; i < nodes.length; i++) {
      (function (node) {
        function activate() {
          activePipelineStage = Number(node.getAttribute("data-stage")) || 0;
          renderPipelineDetail();
        }
        node.addEventListener("click", activate);
        node.addEventListener("pointerenter", function (evt) {
          if (evt.pointerType === "mouse") activate();
        });
      })(nodes[i]);
    }
  }

  function resolveCliResponse(entry) {
    if (entry.type === "whoami") return t("cli.outWhoami");
    if (entry.type === "stack") return t("cli.outStack");
    if (entry.type === "projects") return t("cli.outProjects");
    if (entry.type === "plans") return t("cli.outPlans");
    if (entry.type === "help") return t("cli.outHelp");
    return t("cli.outUnknown").replace("{cmd}", entry.cmd);
  }

  function renderCliOutput() {
    var outEl = document.getElementById("cli-output");
    if (!outEl) return;
    outEl.textContent = "";

    for (var i = 0; i < cliEntries.length; i++) {
      var entry = cliEntries[i];
      var wrap = document.createElement("div");

      var cmdLine = document.createElement("div");
      cmdLine.className = "cli-entry-cmd";
      cmdLine.textContent = "$ " + entry.cmd;

      var resLine = document.createElement("div");
      resLine.className = "cli-entry-out";
      resLine.textContent = resolveCliResponse(entry);

      wrap.appendChild(cmdLine);
      wrap.appendChild(resLine);
      outEl.appendChild(wrap);
    }
    outEl.scrollTop = outEl.scrollHeight;
  }

  function runCliCommand(rawCmd) {
    var cleaned = rawCmd.trim();
    if (!cleaned) return;
    var norm = cleaned.toLowerCase();

    if (norm === "clear" || norm === "cls") {
      cliEntries = [];
      renderCliOutput();
      return;
    }

    var known = ["whoami", "stack", "projects", "plans", "help"];
    var type = known.indexOf(norm) !== -1 ? norm : "unknown";
    cliEntries.push({ cmd: cleaned, type: type });
    if (cliEntries.length > 6) {
      cliEntries = cliEntries.slice(cliEntries.length - 6);
    }
    renderCliOutput();
  }

  function setupCliTerminal() {
    var form = document.getElementById("cli-form");
    var input = document.getElementById("cli-input");
    var chips = document.querySelectorAll(".cli-chip[data-cli-cmd]");

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        runCliCommand(this.getAttribute("data-cli-cmd"));
      });
    }

    if (form && input) {
      form.addEventListener("submit", function (evt) {
        evt.preventDefault();
        runCliCommand(input.value);
        input.value = "";
      });
    }
  }

  function getClusterName(clusterId) {
    var map = {
      all: "skills.clusterAll",
      ml: "skills.clusterMl",
      ai: "skills.clusterAi",
      backend: "skills.clusterBackend",
      frontend: "skills.clusterFrontend"
    };
    return t(map[clusterId] || "skills.clusterAll");
  }

  function applyClusterSelection(clusterId) {
    activeCluster = clusterId || "all";

    var buttons = document.querySelectorAll(".cluster-btn[data-cluster]");
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute("data-cluster") === activeCluster;
      buttons[i].classList.toggle("is-active", active);
      buttons[i].setAttribute("aria-pressed", String(active));
    }

    if (embeddingSpace && embeddingSpace.setCluster) {
      embeddingSpace.setCluster(activeCluster);
    }

    var projects = document.querySelectorAll("[data-project-clusters]");
    var matched = 0;
    for (var j = 0; j < projects.length; j++) {
      var el = projects[j];
      var clusters = (el.getAttribute("data-project-clusters") || "").split(/\s+/);
      var isMatch = activeCluster === "all" || clusters.indexOf(activeCluster) !== -1;
      el.classList.toggle("is-cluster-highlighted", activeCluster !== "all" && isMatch);
      el.classList.toggle("is-cluster-dimmed", activeCluster !== "all" && !isMatch);
      if (isMatch) matched++;
    }

    var noteEl = document.getElementById("embedding-selection-note");
    var projStatus = document.getElementById("projects-highlight-status");
    var clusterLabel = getClusterName(activeCluster);

    if (noteEl) {
      noteEl.textContent = activeCluster === "all"
        ? t("skills.selectionHint")
        : t("skills.selectedClusterMsg")
            .replace("{cluster}", clusterLabel)
            .replace("{count}", String(matched));
    }

    if (projStatus) {
      projStatus.textContent = activeCluster === "all"
        ? t("otherProjects.allVisible")
        : t("otherProjects.filteredStatus")
            .replace("{count}", String(matched))
            .replace("{cluster}", clusterLabel);
    }
  }

  function setupClusterControls() {
    var buttons = document.querySelectorAll(".cluster-btn[data-cluster]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyClusterSelection(this.getAttribute("data-cluster"));
      });
    }
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      textNodes[i].textContent = t(textNodes[i].getAttribute("data-i18n"));
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var attrEl = attrNodes[j];
      var pairs = attrEl.getAttribute("data-i18n-attr").split(",");
      for (var k = 0; k < pairs.length; k++) {
        var pair = pairs[k].trim();
        var sepIdx = pair.indexOf(":");
        if (sepIdx > 0) {
          attrEl.setAttribute(pair.slice(0, sepIdx).trim(), t(pair.slice(sepIdx + 1).trim()));
        }
      }
    }

    var langButtons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var m = 0; m < langButtons.length; m++) {
      var btn = langButtons[m];
      var isActive = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    }

    syncThemeButton();
    updateMetricFormatting();
    renderPipelineDetail();
    renderCliOutput();
    applyClusterSelection(activeCluster);
    renderFormErrors();
    renderValidDraft();

    if (embeddingSpace && embeddingSpace.refreshLabels) embeddingSpace.refreshLabels();
    if (commandPalette && commandPalette.refreshLabels) commandPalette.refreshLabels();

    document.documentElement.classList.remove("i18n-pending");
  }

  function setLanguage(lang, persist) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) return;
    currentLang = lang;
    applyTranslations();
    if (persist !== false) writeStorage(LANG_STORAGE_KEY, lang);
  }

  function setupLanguageSwitcher() {
    var langButtons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener("click", function () {
        setLanguage(this.getAttribute("data-lang"), true);
      });
    }
  }

  function setupBackToTop() {
    var topLink = document.getElementById("back-to-top");
    if (!topLink) return;
    topLink.addEventListener("click", function (evt) {
      evt.preventDefault();
      var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  function setupMobileMenu() {
    var header = document.querySelector(".site-header");
    var menuBtn = document.querySelector('[data-testid="menu"]');
    var mobileNav = document.getElementById("mobile-nav");
    if (!menuBtn || !mobileNav) return;

    function isOpen() {
      return !mobileNav.hidden;
    }

    function closeMenu() {
      if (!isOpen()) return;
      menuBtn.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    }

    menuBtn.addEventListener("click", function () {
      var open = isOpen();
      menuBtn.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    var links = mobileNav.querySelectorAll("a[href^='#']");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", closeMenu);
    }

    document.addEventListener("keydown", function (evt) {
      if (evt.key === "Escape" && isOpen()) {
        closeMenu();
        menuBtn.focus();
      }
    });

    document.addEventListener("pointerdown", function (evt) {
      if (isOpen() && header && !header.contains(evt.target)) closeMenu();
    });

    window.addEventListener("scroll", closeMenu, { passive: true });

    if (window.matchMedia) {
      var dq = window.matchMedia(DESKTOP_MQ);
      if (dq.addEventListener) {
        dq.addEventListener("change", function (e) {
          if (e.matches) closeMenu();
        });
      }
    }
  }

  function runHeroNameDecodeOnce() {
    var nameEl = document.getElementById("hero-name");
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!nameEl || prefersReduced) return;

    var finalText = nameEl.textContent;
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    var duration = 300;
    var start = performance.now();

    function frame(now) {
      var progress = Math.min(1, (now - start) / duration);
      var settled = Math.floor(progress * finalText.length);
      var out = "";
      for (var i = 0; i < finalText.length; i++) {
        if (i < settled || finalText[i] === " ") {
          out += finalText[i];
        } else {
          out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      }
      nameEl.textContent = out;
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        nameEl.textContent = t("hero.name");
      }
    }

    window.requestAnimationFrame(frame);
  }

  function setupMetricsCountUp() {
    var els = document.querySelectorAll(".metric-value[data-count-target]");
    if (!els.length) return;
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function animateEl(el) {
      if (el.dataset.counted === "true") return;
      el.dataset.counted = "true";
      var target = Number(el.getAttribute("data-count-target"));
      if (prefersReduced) {
        el.textContent = formatMetricValue(el, target);
        return;
      }
      var start = performance.now();
      var dur = 600;
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatMetricValue(el, Math.round(target * eased));
        if (p < 1) window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    }

    if (prefersReduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < els.length; i++) animateEl(els[i]);
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            animateEl(entries[j].target);
            io.unobserve(entries[j].target);
          }
        }
      },
      { threshold: 0.2 }
    );
    for (var k = 0; k < els.length; k++) io.observe(els[k]);
  }

  function setupReadingProgress() {
    var caseEl = document.getElementById("careerlens");
    var bar = document.getElementById("case-progress-bar");
    if (!caseEl || !bar) return;

    function update() {
      var rect = caseEl.getBoundingClientRect();
      var total = rect.height - window.innerHeight * 0.45;
      var scrolled = -rect.top + 80;
      var progress = total > 0 ? Math.max(0, Math.min(1, scrolled / total)) : 0;
      bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function setupScrollReveal() {
    var revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < revealEls.length; i++) revealEls[i].classList.add("is-visible");
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add("is-visible");
            io.unobserve(entries[j].target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );
    for (var k = 0; k < revealEls.length; k++) io.observe(revealEls[k]);
  }

  function setupActiveNavTracking() {
    var navLinks = document.querySelectorAll(".desktop-nav a[href^='#'], .mobile-nav a[href^='#']");
    if (!navLinks.length) return;

    var desktopTargets = ["intro", "skills", "projects", "education", "activities", "contact"];
    var mobileTargets = SPY_IDS;

    function resolveActive(targetIds) {
      if (window.scrollY < 160) return "intro";
      var threshold = 160;
      var activeId = "intro";
      for (var i = 0; i < targetIds.length; i++) {
        var el = document.getElementById(targetIds[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          activeId = targetIds[i];
        }
      }
      return activeId;
    }

    function updateActive() {
      var activeDesktop = resolveActive(desktopTargets);
      var activeMobile = resolveActive(mobileTargets);

      for (var i = 0; i < navLinks.length; i++) {
        var link = navLinks[i];
        var href = link.getAttribute("href");
        var isDesktopLink = Boolean(link.closest(".desktop-nav"));
        var activeId = isDesktopLink ? activeDesktop : activeMobile;
        link.classList.toggle("is-active", href === "#" + activeId);
      }
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();
  }

  function renderFormErrors() {
    var statusEl = document.getElementById("form-status");
    var hasAny = false;
    for (var i = 0; i < FIELD_ORDER.length; i++) {
      var key = FIELD_ORDER[i];
      var inputEl = document.getElementById("contact-" + key);
      var errorEl = document.getElementById("error-" + key);
      var errKey = formState.errors[key];
      if (errKey) hasAny = true;
      if (errorEl) errorEl.textContent = errKey ? t(errKey) : "";
      if (inputEl) inputEl.setAttribute("aria-invalid", errKey ? "true" : "false");
    }
    if (statusEl) {
      statusEl.textContent = formState.hasInvalidSubmit && hasAny ? t("contact.formStatusInvalid") : "";
    }
  }

  function formatDraftText(draft) {
    return (
      t("contact.draftFrom") + ": " + draft.name + "\n" +
      t("contact.draftEmail") + ": " + draft.email + "\n\n" +
      t("contact.draftMessage") + ":\n" + draft.message
    );
  }

  function renderValidDraft() {
    var resultBox = document.getElementById("contact-result");
    var titleEl = document.getElementById("contact-result-title");
    var noteEl = document.getElementById("contact-result-note");
    var previewEl = document.getElementById("contact-draft-preview");
    var copyBtn = document.getElementById("copy-draft-btn");

    if (!resultBox || !formState.lastValidDraft) return;
    resultBox.hidden = false;
    if (titleEl) titleEl.textContent = t("contact.resultTitle");
    if (noteEl) noteEl.textContent = t("contact.resultNote");
    if (previewEl) previewEl.textContent = formatDraftText(formState.lastValidDraft);
    if (copyBtn && !formState.copyResetTimer) copyBtn.textContent = t("contact.copyBtn");
  }

  function validateField(fieldName, rawValue) {
    var value = rawValue.trim();
    if (fieldName === "name") {
      if (!value) return "contact.errNameRequired";
      if (value.length < 2) return "contact.errNameShort";
      if (value.length > FIELD_LIMITS.name) return "contact.errNameLong";
      return null;
    }
    if (fieldName === "email") {
      if (!value) return "contact.errEmailRequired";
      if (value.length > FIELD_LIMITS.email) return "contact.errEmailLong";
      if (!EMAIL_PATTERN.test(value)) return "contact.errEmailInvalid";
      return null;
    }
    if (fieldName === "message") {
      if (!value) return "contact.errMessageRequired";
      if (value.length < 10) return "contact.errMessageShort";
      if (value.length > FIELD_LIMITS.message) return "contact.errMessageLong";
      return null;
    }
    return null;
  }

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    var resultBox = document.getElementById("contact-result");
    var copyBtn = document.getElementById("copy-draft-btn");
    if (!form) return;

    var inputs = {};
    for (var i = 0; i < FIELD_ORDER.length; i++) {
      var field = FIELD_ORDER[i];
      var input = document.getElementById("contact-" + field);
      if (!input) return;
      inputs[field] = input;
      (function (fName, el) {
        el.addEventListener("input", function () {
          if (formState.errors[fName]) {
            formState.errors[fName] = validateField(fName, el.value);
            renderFormErrors();
          }
        });
      })(field, input);
    }

    form.addEventListener("submit", function (evt) {
      evt.preventDefault();
      for (var j = 0; j < FIELD_ORDER.length; j++) {
        var f = FIELD_ORDER[j];
        formState.errors[f] = validateField(f, inputs[f].value);
      }
      var firstInvalid = FIELD_ORDER.find(function (f) { return Boolean(formState.errors[f]); });
      formState.hasInvalidSubmit = Boolean(firstInvalid);
      renderFormErrors();

      if (firstInvalid) {
        formState.lastValidDraft = null;
        if (resultBox) resultBox.hidden = true;
        inputs[firstInvalid].focus();
        return;
      }

      formState.lastValidDraft = {
        name: inputs.name.value.trim(),
        email: inputs.email.value.trim(),
        message: inputs.message.value.trim()
      };
      renderValidDraft();
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!formState.lastValidDraft) return;
        copyText(formatDraftText(formState.lastValidDraft), function () {
          copyBtn.textContent = t("contact.copiedBtn");
          showToast(t("contact.draftCopiedToast"));
          if (formState.copyResetTimer) window.clearTimeout(formState.copyResetTimer);
          formState.copyResetTimer = window.setTimeout(function () {
            formState.copyResetTimer = null;
            copyBtn.textContent = t("contact.copyBtn");
          }, 2200);
        });
      });
    }
  }

  function init() {
    currentLang = readStorage(LANG_STORAGE_KEY, SUPPORTED_LANGS, DEFAULT_LANG);
    var bootedTheme = document.documentElement.getAttribute("data-theme");
    currentTheme = SUPPORTED_THEMES.indexOf(bootedTheme) !== -1
      ? bootedTheme
      : readStorage(THEME_STORAGE_KEY, SUPPORTED_THEMES, DEFAULT_THEME);
    document.documentElement.setAttribute("data-theme", currentTheme);

    activeCluster = "all";

    setupLanguageSwitcher();
    setupThemeToggle();
    setupBackToTop();
    setupMobileMenu();
    setupClusterControls();
    setupPipeline();
    setupCliTerminal();
    setupContactForm();

    if (typeof window.createGradientField === "function") {
      gradientField = window.createGradientField({
        canvas: document.getElementById("gradient-field-canvas"),
        initialTheme: currentTheme
      });
    }

    if (typeof window.createEmbeddingSpace === "function") {
      embeddingSpace = window.createEmbeddingSpace({
        canvas: document.getElementById("embedding-canvas"),
        tooltipEl: document.getElementById("embedding-tooltip"),
        resetBtn: document.getElementById("embedding-reset-btn"),
        initialTheme: currentTheme,
        t: t,
        onClusterSelect: applyClusterSelection
      });
    }

    if (typeof window.createCommandPalette === "function") {
      commandPalette = window.createCommandPalette({
        t: t,
        actions: {
          jump: function (selector) {
            var target = document.querySelector(selector);
            if (target) target.scrollIntoView();
          },
          toggleTheme: function () { setTheme(currentTheme === "dark" ? "light" : "dark", true); },
          setLang: function (lang) { setLanguage(lang, true); }
        }
      });
    }

    applyTranslations();
    runHeroNameDecodeOnce();
    setupMetricsCountUp();
    setupReadingProgress();
    setupScrollReveal();
    setupActiveNavTracking();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

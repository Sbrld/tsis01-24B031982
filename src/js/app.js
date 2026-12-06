(function () {
  "use strict";

  var STORAGE_KEY = "portfolio_lang";
  var SUPPORTED_LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var translations = window.PORTFOLIO_I18N || {};
  var currentLang = DEFAULT_LANG;
  var iconCloud = null;

  var formState = {
    errors: { name: null, email: null, message: null },
    lastValidDraft: null,
    copyResetTimer: null
  };

  function getByPath(obj, path) {
    if (!obj || !path) {
      return undefined;
    }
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
    if (typeof val === "string") {
      return val;
    }
    var fallback = getByPath(translations[DEFAULT_LANG], key);
    return typeof fallback === "string" ? fallback : key;
  }

  function loadStoredLanguage() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors in restricted browsing modes
    }
    return DEFAULT_LANG;
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t("meta.description"));
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var attrEl = attrNodes[j];
      var raw = attrEl.getAttribute("data-i18n-attr");
      var pairs = raw.split(",");
      for (var k = 0; k < pairs.length; k++) {
        var pair = pairs[k].trim();
        var sepIdx = pair.indexOf(":");
        if (sepIdx > 0) {
          var attrName = pair.slice(0, sepIdx).trim();
          var attrKey = pair.slice(sepIdx + 1).trim();
          attrEl.setAttribute(attrName, t(attrKey));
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

    renderFormErrors();
    renderValidDraft();

    if (iconCloud && typeof iconCloud.refreshLabels === "function") {
      iconCloud.refreshLabels();
    }
  }

  function setLanguage(lang, persist) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) {
      return;
    }
    currentLang = lang;
    applyTranslations();
    if (persist !== false) {
      saveLanguage(lang);
    }
  }

  function setupLanguageSwitcher() {
    var langButtons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener("click", function () {
        var targetLang = this.getAttribute("data-lang");
        setLanguage(targetLang, true);
      });
    }
  }

  function setupMobileMenu() {
    var menuBtn = document.querySelector('[data-testid="menu"]');
    var mobileNav = document.getElementById("mobile-nav");
    if (!menuBtn || !mobileNav) {
      return;
    }

    function closeMenu() {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    }

    function toggleMenu() {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    }

    menuBtn.addEventListener("click", toggleMenu);

    var links = mobileNav.querySelectorAll("a[href^='#']");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", closeMenu);
    }

    document.addEventListener("keydown", function (evt) {
      if (evt.key === "Escape" && !mobileNav.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && !mobileNav.hidden) {
        closeMenu();
      }
    });
  }

  function setupActiveNavTracking() {
    var sections = document.querySelectorAll("section[data-section]");
    var navLinks = document.querySelectorAll(".desktop-nav a[href^='#'], .mobile-nav a[href^='#']");

    if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
      return;
    }

    function markActive(sectionId) {
      for (var i = 0; i < navLinks.length; i++) {
        var href = navLinks[i].getAttribute("href");
        navLinks[i].classList.toggle("is-active", href === "#" + sectionId);
      }
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            markActive(entries[i].target.id);
          }
        }
      },
      { rootMargin: "-28% 0px -60% 0px", threshold: 0 }
    );

    for (var s = 0; s < sections.length; s++) {
      observer.observe(sections[s]);
    }
  }

  function renderFormErrors() {
    var fields = [
      { key: "name", inputId: "contact-name", errorId: "error-name" },
      { key: "email", inputId: "contact-email", errorId: "error-email" },
      { key: "message", inputId: "contact-message", errorId: "error-message" }
    ];

    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      var inputEl = document.getElementById(f.inputId);
      var errorEl = document.getElementById(f.errorId);
      var errKey = formState.errors[f.key];

      if (errorEl) {
        errorEl.textContent = errKey ? t(errKey) : "";
      }
      if (inputEl) {
        inputEl.setAttribute("aria-invalid", errKey ? "true" : "false");
      }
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

    if (!resultBox || !formState.lastValidDraft) {
      return;
    }

    resultBox.hidden = false;
    if (titleEl) {
      titleEl.textContent = t("contact.resultTitle");
    }
    if (noteEl) {
      noteEl.textContent = t("contact.resultNote");
    }
    if (previewEl) {
      previewEl.textContent = formatDraftText(formState.lastValidDraft);
    }
    if (copyBtn && !formState.copyResetTimer) {
      copyBtn.textContent = t("contact.copyBtn");
    }
  }

  function validateField(fieldName, rawValue) {
    var value = rawValue.trim();

    if (fieldName === "name") {
      if (!value) {
        return "contact.errNameRequired";
      }
      if (value.length < 2) {
        return "contact.errNameShort";
      }
      return null;
    }

    if (fieldName === "email") {
      if (!value) {
        return "contact.errEmailRequired";
      }
      if (!EMAIL_PATTERN.test(value)) {
        return "contact.errEmailInvalid";
      }
      return null;
    }

    if (fieldName === "message") {
      if (!value) {
        return "contact.errMessageRequired";
      }
      if (value.length < 10) {
        return "contact.errMessageShort";
      }
      return null;
    }

    return null;
  }

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var messageInput = document.getElementById("contact-message");
    var resultBox = document.getElementById("contact-result");
    var copyBtn = document.getElementById("copy-draft-btn");

    if (!form || !nameInput || !emailInput || !messageInput) {
      return;
    }

    function attachLiveClear(inputEl, fieldName) {
      inputEl.addEventListener("input", function () {
        if (formState.errors[fieldName]) {
          formState.errors[fieldName] = validateField(fieldName, inputEl.value);
          renderFormErrors();
        }
      });
    }

    attachLiveClear(nameInput, "name");
    attachLiveClear(emailInput, "email");
    attachLiveClear(messageInput, "message");

    form.addEventListener("submit", function (evt) {
      evt.preventDefault();

      formState.errors.name = validateField("name", nameInput.value);
      formState.errors.email = validateField("email", emailInput.value);
      formState.errors.message = validateField("message", messageInput.value);

      renderFormErrors();

      if (formState.errors.name) {
        formState.lastValidDraft = null;
        if (resultBox) {
          resultBox.hidden = true;
        }
        nameInput.focus();
        return;
      }
      if (formState.errors.email) {
        formState.lastValidDraft = null;
        if (resultBox) {
          resultBox.hidden = true;
        }
        emailInput.focus();
        return;
      }
      if (formState.errors.message) {
        formState.lastValidDraft = null;
        if (resultBox) {
          resultBox.hidden = true;
        }
        messageInput.focus();
        return;
      }

      formState.lastValidDraft = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim()
      };
      renderValidDraft();
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!formState.lastValidDraft) {
          return;
        }
        var text = formatDraftText(formState.lastValidDraft);

        function showCopied() {
          copyBtn.textContent = t("contact.copiedBtn");
          if (formState.copyResetTimer) {
            window.clearTimeout(formState.copyResetTimer);
          }
          formState.copyResetTimer = window.setTimeout(function () {
            formState.copyResetTimer = null;
            copyBtn.textContent = t("contact.copyBtn");
          }, 2200);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(showCopied, function () {
            fallbackCopy(text, showCopied);
          });
        } else {
          fallbackCopy(text, showCopied);
        }
      });
    }
  }

  function fallbackCopy(text, onDone) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (_) {
      // Clipboard unsupported
    }
    document.body.removeChild(area);
  }

  function setupIconCloud() {
    if (typeof window.createTechIconCloud !== "function") {
      return;
    }
    iconCloud = window.createTechIconCloud({
      canvas: document.getElementById("tech-icon-cloud"),
      activeLabelEl: document.getElementById("cloud-active-tech"),
      toggleBtn: document.getElementById("cloud-motion-toggle"),
      getHintText: function () {
        return t("intro.cloudHint");
      },
      getReducedMotionHint: function () {
        return t("intro.cloudReducedMotion");
      },
      getToggleLabels: function () {
        return {
          pause: t("intro.cloudPause"),
          resume: t("intro.cloudResume")
        };
      }
    });
  }

  function init() {
    currentLang = loadStoredLanguage();
    setupLanguageSwitcher();
    setupMobileMenu();
    setupContactForm();
    setupIconCloud();
    setupActiveNavTracking();
    applyTranslations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var savedTheme = null;
  var savedLang = null;

  try {
    savedTheme = window.localStorage.getItem("portfolio_theme");
    savedLang = window.localStorage.getItem("portfolio_lang");
  } catch (_) {
    // Ignore storage restrictions
  }

  var theme = "dark";
  if (savedTheme === "dark" || savedTheme === "light") {
    theme = savedTheme;
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    theme = "light";
  }
  root.setAttribute("data-theme", theme);

  if (savedLang === "kk" || savedLang === "ru") {
    root.lang = savedLang;
    root.classList.add("i18n-pending");
  }
})();

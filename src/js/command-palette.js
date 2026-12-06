(function (global) {
  "use strict";

  function createCommandPalette(options) {
    var dialog = document.getElementById("cmd-palette");
    var input = document.getElementById("cmd-input");
    var list = document.getElementById("cmd-list");
    var openBtn = document.getElementById("cmd-open-btn");
    var closeBtn = document.getElementById("cmd-close-btn");
    var t = options.t;
    var actions = options.actions;

    if (!dialog || !input || !list) {
      return null;
    }

    var selectedIdx = 0;
    var filtered = [];

    function buildItems() {
      return [
        { id: "intro", label: t("cmd.actIntro"), cat: t("cmd.catNav"), run: function () { actions.jump("#intro"); } },
        { id: "skills", label: t("cmd.actSkills"), cat: t("cmd.catNav"), run: function () { actions.jump("#skills"); } },
        { id: "careerlens", label: t("cmd.actCareerLens"), cat: t("cmd.catNav"), run: function () { actions.jump("#careerlens"); } },
        { id: "education", label: t("cmd.actEducation"), cat: t("cmd.catNav"), run: function () { actions.jump("#education"); } },
        { id: "subjects", label: t("cmd.actSubjects"), cat: t("cmd.catNav"), run: function () { actions.jump("#subjects"); } },
        { id: "activities", label: t("cmd.actActivities"), cat: t("cmd.catNav"), run: function () { actions.jump("#activities"); } },
        { id: "plans", label: t("cmd.actPlans"), cat: t("cmd.catNav"), run: function () { actions.jump("#plans"); } },
        { id: "contact", label: t("cmd.actContact"), cat: t("cmd.catNav"), run: function () { actions.jump("#contact"); } },
        { id: "privacy", label: t("cmd.actPrivacy"), cat: t("cmd.catNav"), run: function () { actions.jump("#privacy"); } },
        { id: "github", label: t("cmd.actGithub"), cat: t("cmd.catAction"), run: function () { global.open("https://github.com/Sbrld", "_blank", "noopener,noreferrer"); } },
        { id: "careerlens-repo", label: t("cmd.actCareerLensRepo"), cat: t("cmd.catAction"), run: function () { global.open("https://github.com/Sbrld/CareerLens", "_blank", "noopener,noreferrer"); } },
        { id: "theme", label: t("cmd.actTheme"), cat: t("cmd.catPref"), run: actions.toggleTheme },
        { id: "lang-en", label: t("cmd.actLangEn"), cat: t("cmd.catPref"), run: function () { actions.setLang("en"); } },
        { id: "lang-ru", label: t("cmd.actLangRu"), cat: t("cmd.catPref"), run: function () { actions.setLang("ru"); } },
        { id: "lang-kk", label: t("cmd.actLangKk"), cat: t("cmd.catPref"), run: function () { actions.setLang("kk"); } }
      ];
    }

    function renderList() {
      var q = input.value.trim().toLowerCase();
      var all = buildItems();
      filtered = all.filter(function (item) {
        return !q || item.label.toLowerCase().indexOf(q) !== -1 || item.cat.toLowerCase().indexOf(q) !== -1;
      });
      if (selectedIdx >= filtered.length) selectedIdx = 0;

      list.textContent = "";
      if (!filtered.length) {
        var empty = document.createElement("li");
        empty.className = "cmd-item";
        empty.textContent = t("cmd.noMatches");
        list.appendChild(empty);
        return;
      }

      for (var i = 0; i < filtered.length; i++) {
        var item = filtered[i];
        var li = document.createElement("li");
        li.className = "cmd-item" + (i === selectedIdx ? " is-selected" : "");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", String(i === selectedIdx));

        var labelSpan = document.createElement("span");
        labelSpan.textContent = item.label;
        var catSpan = document.createElement("span");
        catSpan.className = "mono-label";
        catSpan.textContent = item.cat;

        li.appendChild(labelSpan);
        li.appendChild(catSpan);

        (function (idx) {
          li.addEventListener("click", function () {
            execute(idx);
          });
        })(i);

        list.appendChild(li);
      }
    }

    function open() {
      if (dialog.open) return;
      input.value = "";
      selectedIdx = 0;
      renderList();
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      input.focus();
    }

    function close() {
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }

    function execute(idx) {
      var chosen = filtered[idx];
      close();
      if (chosen && typeof chosen.run === "function") chosen.run();
    }

    document.addEventListener("keydown", function (evt) {
      if ((evt.metaKey || evt.ctrlKey) && evt.key.toLowerCase() === "k") {
        evt.preventDefault();
        if (dialog.open) close();
        else open();
      }
    });

    input.addEventListener("input", function () {
      selectedIdx = 0;
      renderList();
    });

    input.addEventListener("keydown", function (evt) {
      if (evt.key === "ArrowDown") {
        evt.preventDefault();
        if (filtered.length) {
          selectedIdx = (selectedIdx + 1) % filtered.length;
          renderList();
        }
      } else if (evt.key === "ArrowUp") {
        evt.preventDefault();
        if (filtered.length) {
          selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
          renderList();
        }
      } else if (evt.key === "Enter") {
        evt.preventDefault();
        execute(selectedIdx);
      }
    });

    dialog.addEventListener("click", function (evt) {
      if (evt.target === dialog) close();
    });

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);

    return {
      refreshLabels: function () {
        if (dialog.open) renderList();
      }
    };
  }

  global.createCommandPalette = createCommandPalette;
})(window);

/* Theme bootstrap: runs in <head> to avoid a flash of the wrong theme. */
(function () {
  "use strict";

  var STORAGE_KEY = "academic-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function isValid(value) {
    return value === "light" || value === "dark" || value === "system";
  }

  function getStored() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return isValid(value) ? value : "system";
    } catch (error) {
      return "system";
    }
  }

  function resolve(setting) {
    if (setting === "system") {
      return media && media.matches ? "dark" : "light";
    }
    return setting;
  }

  function apply(setting) {
    var next = isValid(setting) ? setting : "system";
    root.setAttribute("data-theme-setting", next);
    root.setAttribute("data-theme", resolve(next));
  }

  function save(setting) {
    try {
      window.localStorage.setItem(STORAGE_KEY, setting);
    } catch (error) {
      /* Storage can be unavailable in private mode; the theme still works for this page view. */
    }
  }

  window.SiteTheme = {
    STORAGE_KEY: STORAGE_KEY,
    get: getStored,
    save: save,
    apply: apply,
    resolve: resolve,
    media: media
  };

  apply(getStored());
})();

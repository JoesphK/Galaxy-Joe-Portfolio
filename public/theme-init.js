// Runs before first paint (loaded as a blocking script in <head>) so the page
// never flashes the wrong theme. Order of precedence: the visitor's saved
// choice, then their device/browser preference (prefers-color-scheme), then
// dark as the fallback if neither is available.
(function () {
  var dark = true;
  try {
    var saved = localStorage.getItem("theme-pref");
    if (saved === "light" || saved === "dark") {
      dark = saved === "dark";
    } else if (window.matchMedia) {
      dark = !window.matchMedia("(prefers-color-scheme: light)").matches;
    }
  } catch (e) {
    /* keep the dark fallback */
  }
  if (dark) document.documentElement.classList.add("dark");
})();

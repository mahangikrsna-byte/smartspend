// Applies the saved theme before first paint (external file so the CSP needs no inline scripts).
(function () {
  try {
    var t = localStorage.getItem("ss-theme") || "system";
    var dark = t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();

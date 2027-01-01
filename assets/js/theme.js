/* Resolve colour theme before first paint. No external services or tracking. */
(function () {
  "use strict";
  const key = "gravityftth-theme-preference";
  const allowed = new Set(["system", "light", "dark"]);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = "system";
  try {
    const saved = localStorage.getItem(key);
    if (allowed.has(saved)) preference = saved;
  } catch (_) { /* The site also works when storage is disabled. */ }

  function apply(next) {
    preference = allowed.has(next) ? next : "system";
    const theme = preference === "system" ? (media.matches ? "dark" : "light") : preference;
    document.documentElement.dataset.theme = theme;
    const favicon = document.getElementById("favicon");
    if (favicon) favicon.href = "assets/svg/GravityFTTH-icon-" + theme + ".svg";
    const color = document.getElementById("theme-color");
    if (color) color.content = theme === "dark" ? "#0B0F14" : "#F7F8FA";
    return theme;
  }

  window.GravityFTTHTheme = Object.freeze({
    getPreference: () => preference,
    setPreference: (next) => {
      apply(next);
      try { localStorage.setItem(key, preference); } catch (_) { /* Optional preference only. */ }
    }
  });

  apply(preference);
  const onChange = () => { if (preference === "system") apply("system"); };
  if (media.addEventListener) media.addEventListener("change", onChange);
  else if (media.addListener) media.addListener(onChange);
})();

(function () {
  "use strict";
  const control = document.getElementById("theme-mode");
  const theme = window.GravityFTTHTheme;
  if (control && theme) {
    control.value = theme.getPreference();
    control.addEventListener("change", function () { theme.setPreference(control.value); });
  }
})();

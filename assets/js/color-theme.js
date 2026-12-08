(function () {
  var root = document.documentElement;
  var preference = window.matchMedia('(prefers-color-scheme: dark)');
  var savedTheme;

  try {
    savedTheme = localStorage.getItem('color-theme');
  } catch (error) {
    // The switch still works for this page when storage is unavailable.
  }

  function applyTheme() {
    var theme = savedTheme || (preference.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', theme === 'dark');
    }
  }

  applyTheme();
  preference.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem('color-theme', savedTheme);
      } catch (error) {
        // Keep the choice in memory for this page.
      }
    });
  });
}());

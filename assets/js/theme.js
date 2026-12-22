// Light/dark theme switch. The saved choice is applied in <head> before
// first paint; this file only wires up the button.
(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  if (!button) return;

  function render() {
    var dark = root.getAttribute('data-theme') === 'dark';
    var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.title = label;
    button.setAttribute('aria-label', label);
  }

  var switching;

  button.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';

    // Let colours fade for this change only (see _theme-toggle.scss).
    root.classList.remove('theme-switching');
    void root.offsetWidth; // restart the toggle animation
    root.classList.add('theme-switching');
    clearTimeout(switching);
    switching = setTimeout(function () { root.classList.remove('theme-switching'); }, 600);
    if (dark) {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', 'dark');
    }
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    render();
  });

  render();
})();

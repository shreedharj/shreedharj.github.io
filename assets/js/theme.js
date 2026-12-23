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

  function apply(dark) {
    if (dark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    render();
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  button.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') !== 'dark';

    // Cross-fade the whole page where the browser can (see
    // _theme-toggle.scss); otherwise switch at once.
    if (!document.startViewTransition || reduceMotion.matches) {
      apply(dark);
      return;
    }

    root.classList.add('theme-switching');
    var done = function () { root.classList.remove('theme-switching'); };
    document.startViewTransition(function () { apply(dark); }).finished.then(done, done);
  });

  render();
})();

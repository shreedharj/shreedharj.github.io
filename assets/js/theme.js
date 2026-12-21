// Light/dark theme switch. The saved choice is applied in <head> before
// first paint; this file only wires up the button.
(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  if (!button) return;

  function render() {
    var dark = root.getAttribute('data-theme') === 'dark';
    var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.textContent = dark ? '\u2600' : '\u263E';
    button.title = label;
    button.setAttribute('aria-label', label);
  }

  button.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';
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

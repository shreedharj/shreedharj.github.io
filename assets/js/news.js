// "Show past events" toggle. Animates height between 0 and the content's
// natural height, then releases it so the panel stays responsive.
(function () {
  var button = document.querySelector('.news-toggle');
  var panel = document.getElementById('news-past');
  if (!button || !panel) return;

  var icon = button.querySelector('.news-toggle-icon');
  var label = button.querySelector('.news-toggle-label');

  button.addEventListener('click', function () {
    var open = button.getAttribute('aria-expanded') === 'true';

    // Pin the current height so the transition has a start value.
    panel.style.height = (open ? panel.scrollHeight : 0) + 'px';
    panel.offsetHeight; // force reflow
    panel.style.height = (open ? 0 : panel.scrollHeight) + 'px';

    button.setAttribute('aria-expanded', String(!open));
    icon.textContent = open ? '\u25B6' : '\u25BC';
    label.textContent = open ? 'Show past events' : 'Hide past events';
  });

  panel.addEventListener('transitionend', function () {
    if (button.getAttribute('aria-expanded') === 'true') {
      panel.style.height = 'auto';
    }
  });
})();

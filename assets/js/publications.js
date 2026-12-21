// BibTeX panels: show/hide, and copy to clipboard.
(function () {
  document.querySelectorAll('[data-bibtex-toggle]').forEach(function (button) {
    var panel = button.closest('.pub').querySelector('.bibtex');
    button.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    });
  });

  document.querySelectorAll('[data-bibtex-copy]').forEach(function (button) {
    var feedback = document.createElement('span');
    feedback.textContent = 'Copied!';
    var timer;

    button.addEventListener('click', function () {
      var text = button.closest('.bibtex').querySelector('pre').textContent;
      navigator.clipboard.writeText(text).then(function () {
        button.insertBefore(feedback, button.firstChild);
        clearTimeout(timer);
        timer = setTimeout(function () { feedback.remove(); }, 1000);
      });
    });
  });
})();

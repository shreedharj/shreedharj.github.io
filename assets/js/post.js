// Appends a relative age, e.g. "(2yrs ago)", to a post's date.
(function () {
  var el = document.getElementById('post-date');
  if (!el) return;

  var days = Math.ceil(Math.abs(Date.now() - new Date(el.dateTime)) / 86400000);
  var months = Math.floor(days / 30);
  var years = Math.floor(months / 12);

  var age;
  if (years >= 1) {
    age = years + (years === 1 ? 'yr' : 'yrs');
  } else if (months >= 1) {
    age = months + (months === 1 ? 'mo' : 'mos');
  } else {
    age = days + (days === 1 ? ' day' : ' days');
  }

  el.textContent += ' (' + age + ' ago)';
})();

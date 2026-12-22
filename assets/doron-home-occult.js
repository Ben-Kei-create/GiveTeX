/* The plain navigation is the fallback and resumes at midnight in Japan. */
(function () {
  'use strict';
  var start = Date.parse('2026-12-19T00:00:00+09:00');
  var end = Date.parse('2026-12-20T00:00:00+09:00');
  var timer;
  function update() {
    clearTimeout(timer);
    var now = Date.now();
    document.documentElement.classList.toggle('doron-occult-day', now >= start && now < end);
    if (now < end) timer = setTimeout(update, Math.min(2147483647, (now < start ? start : end) - now));
  }
  update();
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
}());

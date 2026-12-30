(function () {
  'use strict';
  var box = document.getElementById('promoTimer');
  if (!box) return;
  var key = 'promo_deadline_' + ((window.SITE_CONFIG || {}).niche || '') + '_' + ((window.SITE_CONFIG || {}).variant || '');
  var deadline;
  try {
    deadline = Number(localStorage.getItem(key));
    if (!deadline || deadline < Date.now()) {
      deadline = Date.now() + 3 * 86400000;
      localStorage.setItem(key, String(deadline));
    }
  } catch (e) {
    deadline = Date.now() + 3 * 86400000;
  }

  var dEl = document.getElementById('promoDays');
  var hEl = document.getElementById('promoHours');
  var mEl = document.getElementById('promoMinutes');
  var sEl = document.getElementById('promoSeconds');

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function tick() {
    var left = deadline - Date.now();
    if (left < 0) left = 0;
    var s = Math.floor(left / 1000);
    dEl.textContent = pad(Math.floor(s / 86400));
    hEl.textContent = pad(Math.floor(s % 86400 / 3600));
    mEl.textContent = pad(Math.floor(s % 3600 / 60));
    sEl.textContent = pad(s % 60);
  }

  tick();
  setInterval(tick, 1000);
})();

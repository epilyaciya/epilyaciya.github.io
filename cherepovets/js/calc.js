(function () {
  'use strict';
  var zone = document.getElementById('calcZone');
  var count = document.getElementById('calcCount');
  var total = document.getElementById('calcTotal');
  var note = document.getElementById('calcNote');
  if (!zone || !count || !total) return;

  function update() {
    var price = Number(zone.value);
    var opt = count.options[count.selectedIndex];
    var n = Number(opt.value);
    var disc = Number(opt.dataset.discount || 0);
    var sum = price * n * (1 - disc / 100);
    total.textContent = Math.round(sum).toLocaleString('ru-RU') + ' ₽';
    note.textContent = disc
      ? 'Скидка за курс: ' + disc + '% (экономия ' + Math.round(price * n * disc / 100).toLocaleString('ru-RU') + ' ₽)'
      : 'Выберите курс из 4–8 процедур — будет дешевле';
  }

  zone.addEventListener('change', update);
  count.addEventListener('change', update);
  update();
})();

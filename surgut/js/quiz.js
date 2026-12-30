(function () {
  'use strict';

  var form = document.getElementById('quizForm');
  if (!form) return;

  var steps = Array.prototype.slice.call(form.querySelectorAll('.quiz-step'));
  var btnNext = document.getElementById('quizNext');
  var btnBack = document.getElementById('quizBack');
  var btnReset = document.getElementById('quizReset');
  var bar = document.getElementById('quizBar');
  var label = document.getElementById('quizStepLabel');
  var outZone = document.getElementById('quizZone');
  var outTotal = document.getElementById('quizTotal');
  var outNote = document.getElementById('quizNote');

  var current = 0;

  function selected(name) {
    return form.querySelector('input[name="' + name + '"]:checked');
  }

  function updateResult() {
    var z = selected('zone');
    var c = selected('count');
    if (!z || !c || !outTotal) return;
    var price = Number(z.value);
    var n = Number(c.value);
    var disc = Number(c.dataset.discount || 0);
    var base = price * n;
    var sum = Math.round(base * (1 - disc / 100));
    var save = Math.round(base * disc / 100);
    if (outZone) outZone.textContent = z.dataset.title;
    outTotal.textContent = sum.toLocaleString('ru-RU') + ' ₽';
    outNote.textContent = z.dataset.title + ' · ' + c.dataset.title +
      (disc ? ' — скидка ' + disc + '% (экономия ' + save.toLocaleString('ru-RU') + ' ₽)' : ' — без скидки, курс дешевле');
  }

  function refreshButtons() {
    if (current === 0) {
      btnNext.disabled = !selected('zone');
    } else if (current === 1) {
      btnNext.disabled = !selected('count');
    }
    btnBack.hidden = current === 0;
    btnNext.hidden = current === steps.length - 1;
  }

  function show(index) {
    current = index;
    steps.forEach(function (s, i) { s.hidden = i !== index; });
    if (bar) bar.style.width = Math.round((index + 1) / steps.length * 100) + '%';
    if (label) label.textContent = 'Шаг ' + (index + 1) + ' из ' + steps.length;
    refreshButtons();
    if (index === steps.length - 1) {
      updateResult();
      if (window.reachGoal) window.reachGoal('quiz_result');
    }
  }

  form.addEventListener('change', function () {
    refreshButtons();
    if (current === steps.length - 1) updateResult();
  });

  btnNext.addEventListener('click', function () {
    if (current < steps.length - 1) show(current + 1);
  });

  btnBack.addEventListener('click', function () {
    if (current > 0) show(current - 1);
  });

  if (btnReset) {
    btnReset.addEventListener('click', function () {
      form.reset();
      show(0);
    });
  }

  show(0);
})();

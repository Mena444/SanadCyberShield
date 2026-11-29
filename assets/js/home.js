let selected = 0;

const names = {
  5: 'طارئ',
  4: 'خطر',
  3: 'عادي',
  2: 'يمكن تأجيله',
  1: 'ليس خطر'
};

const box = document.getElementById('levels');

box.innerHTML = [5, 4, 3, 2, 1].map(n => `
  <div class="level">
    <button class="circ s${n}" data-sev="${n}">${names[n]}</button>
    ${n === 5 ? '<small>يحتاج معالجة بسرعة</small>' : ''}
  </div>`).join('');

box.onclick = e => {
  const b = e.target.closest('[data-sev]');
  if (!b) return;

  selected = +b.dataset.sev;

  box.querySelectorAll('.circ').forEach(x =>
    x.classList.toggle('on', +x.dataset.sev === selected)
  );

  document.getElementById('continue').disabled = false;
};

document.getElementById('continue').onclick = () => {
  if (selected) {
    sessionStorage.setItem('sanad_severity', selected);
    location.href = 'pages/survey.html';
  }
};

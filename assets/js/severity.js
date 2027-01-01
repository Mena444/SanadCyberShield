// لما المبلّغة تختار، بنحفظ الخطورة عشان نستخدمها بالاستبيان
document.querySelectorAll('.level').forEach(card => card.addEventListener('click', () => {
  document.querySelectorAll('.level').forEach(c => c.classList.remove('ring-4', 'ring-mint'));
  card.classList.add('ring-4', 'ring-mint');
  sessionStorage.setItem('severity', card.dataset.level);
  location.assign('survey.html');
}));

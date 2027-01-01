document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  const id = String(Date.now());
  const report = {
    id, status: 'sent', messages: [],
    date: new Date().toLocaleDateString('ar'),
    type: document.querySelector('[name=type]:checked').value,
    severity: sessionStorage.getItem('severity') || 'medium',
    where: document.getElementById('where').value,
    when: document.getElementById('when').value,
    details: document.getElementById('details').value
  };
  localStorage.setItem('reports', JSON.stringify([report, ...getReports()]));
  location.assign('chat.html?id=' + id);
});
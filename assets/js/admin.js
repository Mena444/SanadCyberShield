let selected = null;
const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

function draw() {
  const order = Object.keys(levels);
  const list = getReports().sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity));

  const stats = [['كل البلاغات', list.length], ...Object.entries(labels).map(([k, t]) => [t, list.filter(r => r.status === k).length])];
  document.getElementById('stats').replaceChildren(...stats.map(([title, n]) => {
    const card = el('div', title);
    card.className = 'card';
    card.prepend(el('b', n));
    return card;
  }));

  document.getElementById('rows').replaceChildren(...list.map(r => {
    const tr = document.createElement('tr');
    tr.className = r.id === selected ? 'active' : '';
    tr.append(...[r.type, levels[r.severity], r.date, labels[r.status]].map(t => el('td', t)));
    tr.onclick = () => {
      selected = r.id;
      if (r.status === 'sent') updateReport(r.id, x => x.status = 'review');
      draw();
    };
    return tr;
  }));

  const r = findReport(selected);
  document.getElementById('send').hidden = !r;
  if (!r) return;
  const fields = { 'النوع': r.type, 'الخطورة': levels[r.severity], 'وين صار': r.where, 'متى': r.when, 'التفاصيل': r.details, 'الحالة': labels[r.status] };
  document.getElementById('info').replaceChildren(...Object.entries(fields).flatMap(([k, v]) => [el('dt', k), el('dd', v)]));
  document.getElementById('chat').replaceChildren(...r.messages.map(m => {
    const p = el('p', m.text);
    p.className = 'msg' + (m.from === 'admin' ? ' me' : '');
    return p;
  }));
}

document.getElementById('send').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('text');
  updateReport(selected, r => r.messages.push({ from: 'admin', text: input.value }));
  input.value = '';
  draw();
});
window.addEventListener('storage', draw);
draw();
const list = document.getElementById('list');
const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

list.replaceChildren(...getReports().map(r => {
    const card = el('a', '');
    card.className = 'report';
    card.href = 'chat.html?id=' + r.id;
    card.append(el('strong', r.type), el('p', 'الخطورة: ' + levels[r.severity]), el('p', r.date), el('p', labels[r.status]));
    return card;
}));
if (!getReports().length) list.textContent = 'ما عندك بلاغات لسا.';
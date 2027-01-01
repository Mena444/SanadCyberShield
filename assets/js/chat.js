const id = new URLSearchParams(location.search).get('id');
if (!findReport(id)) location.replace('my-reports.html');
const solved = document.getElementById('solved');

function draw() {
    const r = findReport(id);
    if (!r) return;
    document.getElementById('chat').replaceChildren(...r.messages.map(m => {
        const box = document.createElement('div');
        box.className = 'msg ' + (m.from === 'admin' ? 'admin' : 'me');
        box.textContent = m.text;
        return box;
    }));
    const badge = document.getElementById('status');
    badge.textContent = labels[r.status];
    badge.classList.toggle('done', r.status === 'done');
    solved.hidden = r.status !== 'review';
}

document.getElementById('send').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('text');
    updateReport(id, r => r.messages.push({ from: 'reporter', text: input.value }));
    input.value = '';
    draw();
});
solved.addEventListener('click', () => { updateReport(id, r => r.status = 'done'); draw(); });
window.addEventListener('storage', draw);
draw();
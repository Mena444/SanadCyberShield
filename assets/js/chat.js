const r = getReport();
const u = currentUser();

if (!r) {
  document.getElementById('messages').innerHTML =
    '<p class="sys">لا توجد محادثة محددة. <a href="../index.html">ابدأ بلاغًا</a></p>';
} else {
  const isSup = u?.role === 'supervisor' && u.email === r.supervisor;
  const side = isSup ? 'supervisor' : 'user';

  document.getElementById('chathead').innerHTML = `
    <b>${isSup ? 'محادثة مع صاحب البلاغ' : 'المشرف: مشرف الأمن السيبراني'}</b>
    <span class="badge s${r.severity}">${severityName(r.severity)}</span>
    <span class="code">${esc(r.id)}</span>
    <details class="details">
      <summary>تفاصيل البلاغ</summary>
      <p>
        النوع: <b>${esc(r.type)}</b><br>
        السبب: ${esc(r.reason)}<br>
        الشرح: ${esc(r.description)}<br>
        وقت الحادث: ${esc(r.when)}
      </p>
      ${r.image ? `<img class="preview" src="${r.image}" alt="مرفق">` : ''}
    </details>`;

  const area = document.getElementById('messages');

  function draw() {
    area.innerHTML =
      r.messages.map(m =>
        `<div class="bubble ${m.from === side ? 'me' : 'other'}">${esc(m.text)}</div>`
      ).join('')
      || '<p class="sys">بدأت المحادثة. اكتب رسالتك.</p>';

    area.scrollTop = area.scrollHeight;
  }

  function send() {
    const inp = document.getElementById('message');
    const text = inp.value.trim();
    if (!text) return;

    r.messages.push({ from: side, text, time: Date.now() });
    save();
    inp.value = '';
    draw();
  }

  document.getElementById('send').onclick = send;

  document.getElementById('message').onkeydown = e => {
    if (e.key === 'Enter') send();
  };

  draw();
}

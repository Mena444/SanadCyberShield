// تخزين تجريبي بالمتصفح بدل السيرفر
const load = (key, fallback) => JSON.parse(localStorage.getItem(key)) ?? fallback;
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

function drawChat(me) {
  const box = document.getElementById('chat');
  box.replaceChildren(...load('messages', []).map(m => {
    const p = document.createElement('p');
    p.className = 'rounded-xl p-3 w-4/5 ' + (m.from === me ? 'bg-teal-800 text-white mr-auto' : 'bg-slate-700 text-white');
    p.textContent = m.text; // textContent عشان ما حدا يقدر يحقن كود (XSS)
    return p;
  }));
}

function startChat(me) {
  drawChat(me);
  document.getElementById('send').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('text');
    save('messages', [...load('messages', []), { from: me, text: input.value }]);
    input.value = '';
    drawChat(me);
  });
  window.addEventListener('storage', () => drawChat(me));
}

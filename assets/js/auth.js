// نموذج أولي للواجهة فقط: ما في سيرفر، وما بنخزّن كلمة المرور
const $ = id => document.getElementById(id);
const form = document.querySelector('form');
const say = t => $('msg').textContent = t;

// اسم مستخدم عشوائي، مش مشتق من الاسم أو الإيميل
if ($('username')) $('username').textContent = 'sanad_' + Math.random().toString(36).slice(2, 7);

$('eye')?.addEventListener('click', () => {
  $('password').type = $('password').type === 'password' ? 'text' : 'password';
});

if ($('bar')) $('password').addEventListener('input', e => {
  const v = e.target.value;
  const score = [v.length >= 8, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
  $('bar').style.width = score * 25 + '%';
  $('bar').style.background = ['#f87171', '#f87171', '#fbbf24', '#a3e635', '#3fd0bd'][score];
  $('strength').textContent = ['٨ خانات على الأقل', 'ضعيفة', 'متوسطة', 'جيدة', 'قوية'][score];
});

document.querySelectorAll('.oauth').forEach(b => b.onclick = () => say('الدخول عبر Google بيشتغل بعد ربط السيرفر.'));

form?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('.primary'), label = btn.textContent;
  btn.disabled = true;
  btn.innerHTML = '<span class="h-5 w-5 border-2 border-night border-t-transparent rounded-full animate-spin"></span> لحظة…';
  setTimeout(() => { if ($('password')) return location.assign('severity.html'); btn.disabled = false; btn.textContent = label; say('نموذج تجريبي: الواجهة شغالة، والربط بالسيرفر لسا.'); }, 1200);
});

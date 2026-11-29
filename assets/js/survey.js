const sev = Number(sessionStorage.getItem('sanad_severity') || 0);

if (!sev) {
  location.href = '../index.html';
}

document.getElementById('severity').textContent = severityName(sev);

const types = ['ابتزاز إلكتروني', 'اختراق حساب', 'احتيال رقمي', 'أخرى'];

const why = {
  "ابتزاز إلكتروني": [
    "صور أو محتوى خاص وصل لشخص ثم استُخدم للتهديد",
    "تعرفت على شخص عبر الإنترنت بحساب وهمي أو مزيّف",
    "تسريب محتواي بعد اختراق حسابي أو جهازي",
    "شخص أعرفه يستغل ما لديه",
    "محتوى مفبرك أو معدّل بالذكاء الاصطناعي ينسب لي",
    "لا أدري"
  ],
  "اختراق حساب": [
    "شاركت رمز التحقق OTP مع شخص",
    "ضغطت على رابط مشبوه أو أدخلت بياناتي في موقع مزيّف",
    "كلمة مرور ضعيفة أو مستخدمة في عدة حسابات",
    "تسجيل دخول على جهاز مشترك أو عام وبقي مفتوحًا",
    "مسحت رمز QR أو ربطت جهازًا غريبًا بحسابي",
    "ثبتّ تطبيقًا أو ملفًا مشبوهًا",
    "لا أدري"
  ],
  "احتيال رقمي": [
    "متجر أو إعلان وهمي بعرض مغرٍ جدًا",
    "عرض عمل أو ربح سريع غير حقيقي",
    "رابط أو رسالة تنتحل جهة معروفة",
    "حساب ينتحل شخصية أعرفها",
    "جائزة أو استثمار وهمي",
    "لا أدري"
  ],
  "أخرى": [
    "تهديد أو مضايقة من حساب مجهول",
    "تسريب بياناتي من موقع أو تطبيق",
    "سبب آخر",
    "لا أدري"
  ]
};

const type = document.getElementById('type');
const reason = document.getElementById('reason');

type.innerHTML = types.map(t => `<option>${t}</option>`).join('');

function fillReasons() {
  reason.innerHTML = why[type.value].map(x => `<option>${esc(x)}</option>`).join('');
}

type.onchange = fillReasons;
fillReasons();

const now = new Date();
document.getElementById('date').value = now.toISOString().slice(0, 10);
document.getElementById('date').max = now.toISOString().slice(0, 10);
document.getElementById('time').value = now.toTimeString().slice(0, 5);

let imageData = '';

document.getElementById('image').onchange = () => {
  const f = document.getElementById('image').files[0];
  if (!f) return;

  const rd = new FileReader();
  rd.onload = () => {
    imageData = rd.result;
    const p = document.getElementById('preview');
    p.src = imageData;
    p.hidden = false;
  };
  rd.readAsDataURL(f);
};

document.getElementById('survey').onsubmit = e => {
  e.preventDefault();

  const text = document.getElementById('description').value.trim();

  if (text.length < 5) {
    document.getElementById('error').textContent = 'اكتب شرحًا مختصرًا لما حدث.';
    return;
  }

  const user = currentUser();
  const sup = db.users.find(u => u.role === 'supervisor') || { email: 'admin@sanad.demo' };

  const report = {
    id: 'SND-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    owner: user?.email || '',
    supervisor: sup.email,
    severity: sev,
    type: type.value,
    reason: reason.value,
    description: text,
    image: imageData,
    when: document.getElementById('date').value + ' ' + document.getElementById('time').value,
    messages: [{ from: 'user', text, time: Date.now() }]
  };

  db.reports.push(report);
  db.lastReport = report.id;
  save();

  sessionStorage.setItem('sanad_current_report', report.id);
  location.href = 'chat.html';
};

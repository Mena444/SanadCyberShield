const STORAGE_KEY = 'sanad_frontend_demo_v1';
const OWNER = 'admin@sanad.demo';

const seedData = {
  users: [
    {
      name: 'مستخدمة تجريبية',
      email: 'demo@sanad.ps',
      password: 'demo1234',
      role: 'user'
    },
    {
      name: 'مشرف تجريبي',
      email: OWNER,
      password: 'admin1234',
      role: 'supervisor'
    }
  ],
  reports: [
    {
      id: 'SND-DEMO01',
      owner: 'demo@sanad.ps',
      supervisor: OWNER,
      severity: 5,
      type: 'ابتزاز إلكتروني',
      reason: 'لا أدري',
      description: 'شخص يهددني بنشر صور خاصة إن لم أرسل له مبلغًا من المال.',
      when: '2026-11-23 20:15',
      messages: [
        {
          from: 'user',
          text: 'شخص يهددني بنشر صور خاصة إن لم أرسل له مبلغًا من المال.',
          time: Date.now()
        }
      ]
    }
  ],
  session: null,
  lastReport: 'SND-DEMO01'
};

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(seedData);
  } catch {
    return structuredClone(seedData);
  }
}

let db = readStore();

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function currentUser() {
  return db.users.find(u => u.email === db.session) || null;
}

function reportById(id) {
  return db.reports.find(r => r.id === id);
}

function getReport() {
  return reportById(sessionStorage.getItem('sanad_current_report') || db.lastReport);
}

function setReport(id) {
  sessionStorage.setItem('sanad_current_report', id);
  db.lastReport = id;
  save();
}

function severityName(n) {
  return ({
    5: 'طارئ',
    4: 'خطر',
    3: 'عادي',
    2: 'يمكن تأجيله',
    1: 'ليس خطر'
  })[n] || '—';
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

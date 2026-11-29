const user = currentUser();
const root = document.getElementById('profile');

if (!user) {
  root.innerHTML = `
    <div class="card">
      <p>سجّل الدخول لعرض حسابك.</p>
      <a class="btn" href="login.html">تسجيل الدخول</a>
    </div>`;
} else {
  const reports = user.role === 'supervisor'
    ? db.reports.filter(r => r.supervisor === user.email)
    : db.reports.filter(r => r.owner === user.email);

  root.innerHTML = `
    <div class="card row">
      <span class="avatar">${esc(user.name.slice(0, 1))}</span>
      <div>
        <b>${esc(user.name)}</b><br>
        <span class="mut" dir="ltr">${esc(user.email)}</span>
      </div>
      <span class="sp"></span>
      <button class="btn sm alt" id="logout">تسجيل خروج</button>
    </div>

    <h2>${user.role === 'supervisor' ? 'البلاغات الواردة' : 'بلاغاتي'}</h2>

    ${reports.length
      ? reports.map(r => `
        <div class="card row">
          <span class="badge s${r.severity}">${severityName(r.severity)}</span>
          <span>${esc(r.type)}</span>
          <span class="code">${esc(r.id)}</span>
          <span class="sp"></span>
          <a class="btn sm" href="chat.html" data-report="${r.id}">عرض المحادثة</a>
        </div>`).join('')
      : '<div class="card mut">لا توجد بلاغات مرتبطة بهذا الحساب بعد.</div>'}`;

  root.querySelector('#logout').onclick = () => logout();

  root.querySelectorAll('[data-report]').forEach(a =>
    a.onclick = () => setReport(a.dataset.report)
  );
}

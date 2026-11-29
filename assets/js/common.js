const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 4 7v8c0 7.5 5 13 12 15 7-2 12-7.5 12-15V7z" fill="var(--brand)"/><path d="m10.5 16 4 4 7-8" stroke="#04201c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>سَنَد`;

document.querySelectorAll('.logo').forEach(el => el.innerHTML = logo);

const user = currentUser();
const acct = document.getElementById('account');

if (acct) {
  acct.innerHTML = user
    ? `<a class="btn sm alt" href="profile.html">${esc(user.name)} · حسابي</a>`
    : `<a class="btn sm" href="login.html">تسجيل الدخول</a>`;
}

function logout() {
  db.session = null;
  save();
  location.href = 'index.html';
}

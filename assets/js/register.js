document.getElementById('register').onsubmit = e => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const pass = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;

  if (pass.length < 6) {
    document.getElementById('error').textContent = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.';
    return;
  }

  if (pass !== confirm) {
    document.getElementById('error').textContent = 'كلمتا المرور غير متطابقتين.';
    return;
  }

  if (db.users.some(x => x.email.toLowerCase() === email)) {
    document.getElementById('error').textContent = 'البريد مسجل مسبقًا.';
    return;
  }

  db.users.push({ name, email, password: pass, role: 'user' });
  db.session = email;
  save();
  location.href = 'profile.html';
};

document.getElementById('login').onsubmit = e => {
  e.preventDefault();

  if (!document.getElementById('privacy').checked) {
    document.getElementById('error').textContent = 'يجب الموافقة على سياسة الخصوصية.';
    return;
  }

  const email = document.getElementById('email').value.trim().toLowerCase();
  const pass = document.getElementById('password').value;
  const u = db.users.find(x => x.email.toLowerCase() === email && x.password === pass);

  if (!u) {
    document.getElementById('error').textContent = 'البريد أو كلمة المرور غير صحيحة.';
    return;
  }

  db.session = u.email;
  save();
  location.href = 'profile.html';
};

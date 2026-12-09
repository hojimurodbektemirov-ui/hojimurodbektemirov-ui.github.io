/* Kirish: login va parolni admin beradi */
(() => {
  const { $ } = Z;
  const params = new URLSearchParams(location.search);
  // faqat o'z sahifalarimizga qaytaramiz (open redirect bo'lmasin)
  const SAFE = ['dashboard.html', 'admin.html', 'cefr.html', 'ielts.html', 'english-class.html', 'index.html'];
  const next = SAFE.includes(params.get('next')) ? params.get('next') : 'dashboard.html';
  if (Z.me()) { location.replace(next); return; }
  $('#ended').hidden = !params.has('ended');

  const form = $('#f-login'), err = $('.err', form), btn = $('[type=submit]', form);
  $('[data-eye]').addEventListener('click', (e) => {
    const inp = e.target.previousElementSibling, hidden = inp.type === 'password';
    inp.type = hidden ? 'text' : 'password'; e.target.textContent = hidden ? 'Yashirish' : 'Ko‘rsatish';
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = ''; btn.disabled = true; btn.textContent = 'Tekshirilmoqda…';
    try { await Z.login(form.login.value, form.pw.value); location.href = next; }
    catch (x) { err.textContent = x.message || 'Xatolik yuz berdi. Qayta urinib ko‘ring.'; btn.disabled = false; btn.textContent = 'Kirish'; }
  });
})();

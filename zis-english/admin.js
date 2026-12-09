/* Admin: o'quvchi hisoblarini yaratish va accounts.json faylini tayyorlash.
   Bu sahifa saytni o'zgartira olmaydi: faylni GitHub'ga yuklagan odamgina hisoblarni o'zgartiradi. */
(() => {
  const { $, esc } = Z;
  let users = [];
  let dirty = false;
  const NAMES = { ielts: 'IELTS', cefr: 'CEFR' };
  const ALPH = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const genPw = (n = 10) => [...crypto.getRandomValues(new Uint32Array(n))].map((x) => ALPH[x % ALPH.length]).join('');
  const slug = (s) => s.toLowerCase().replace(/[ʻ‘’']/g, '').normalize('NFKD').replace(/[^\w\s.-]/g, '').trim().split(/\s+/).slice(0, 2).join('.').slice(0, 32);

  const setDirty = (v) => { dirty = v; $('#dirty').hidden = !v; };
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  function render() {
    $('#count').textContent = users.length;
    const q = $('#q').value.trim().toLowerCase();
    const list = users.filter((u) => !q || u.name.toLowerCase().includes(q) || u.login.includes(q));
    $('#list').innerHTML = list.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>O‘quvchi</th><th>Bo‘limlar</th><th>Muddat</th><th><span class="sr">Amallar</span></th></tr></thead><tbody>${list.map((u) => `<tr>
        <td><b>${esc(u.name)}</b><br><span class="muted small">${esc(u.login)}</span></td>
        <td>${(u.access || []).map((k) => `<span class="chip chip-${k}">${NAMES[k]}</span>`).join(' ') || '<span class="muted small">yopiq</span>'}</td>
        <td class="small">${u.until ? esc(u.until) : 'cheksiz'}</td>
        <td><div class="row" style="justify-content:flex-end;gap:6px"><button class="btn btn-sm btn-ghost" type="button" data-edit="${esc(u.login)}">Tahrirlash</button><button class="btn btn-sm btn-ghost" type="button" data-reset="${esc(u.login)}">Yangi parol</button><button class="btn btn-sm btn-ghost danger" type="button" data-del="${esc(u.login)}">O‘chirish</button></div></td>
      </tr>`).join('')}</tbody></table></div>`
      : `<div class="empty"><h3 class="h4">${users.length ? 'Hech narsa topilmadi' : 'Hali hisob yo‘q'}</h3><p>${users.length ? 'Qidiruvni o‘zgartiring.' : 'Chapdagi forma orqali birinchi o‘quvchi hisobini yarating.'}</p></div>`;
  }

  function showCreds(u, pw, title) {
    const text = `ZIS English\nLogin: ${u.login}\nParol: ${pw}\nBo‘limlar: ${(u.access || []).map((k) => NAMES[k]).join(', ') || '—'}`;
    const body = Z.modal(title, `<p class="muted">Parol faqat hozir ko‘rinadi. Uni o‘quvchiga bering yoki nusxa oling.</p>
      <div class="creds"><div><span>Login</span><b>${esc(u.login)}</b></div><div><span>Parol</span><b>${esc(pw)}</b></div></div>
      <div class="row"><button class="btn btn-primary" type="button" data-copy>Nusxa olish</button><button class="btn btn-ghost" type="button" data-ok>Tayyor</button></div>
      <p class="notice small">Esda tuting: o‘zgarish saytda ishlashi uchun accounts.json faylini yuklab olib, GitHub’ga joylang.</p>`);
    $('[data-copy]', body).addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); Z.toast('Login va parol nusxalandi'); } catch { Z.toast('Nusxalab bo‘lmadi — qo‘lda ko‘chiring'); }
    });
    $('[data-ok]', body).addEventListener('click', Z.closeModal);
  }

  async function setPassword(u, pw) {
    u.salt = Z.hex(crypto.getRandomValues(new Uint8Array(16)));
    u.hash = await Z.hash(pw, u.salt);
  }

  // yangi hisob
  const f = $('#add');
  f.pw.value = genPw();
  $('#gen').addEventListener('click', () => { f.pw.value = genPw(); });
  f.name.addEventListener('input', () => { if (!f.login.dataset.touched) f.login.value = slug(f.name.value); });
  f.login.addEventListener('input', () => { f.login.dataset.touched = '1'; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('.err', f);
    const d = new FormData(f);
    const name = String(d.get('name')).trim(), login = String(d.get('login')).trim().toLowerCase(), pw = String(d.get('pw'));
    const access = d.getAll('access'), until = String(d.get('until') || '');
    if (name.length < 2) return (err.textContent = 'Ism va familiyani kiriting.');
    if (!Z.LOGIN_RE.test(login)) return (err.textContent = 'Login 3–32 belgi: kichik lotin harflari, raqam, nuqta, chiziqcha.');
    if (users.some((u) => u.login === login)) return (err.textContent = 'Bu login band. Boshqasini tanlang.');
    if (pw.length < 8) return (err.textContent = 'Parol kamida 8 belgidan iborat bo‘lsin.');
    err.textContent = '';
    const u = { login, name, access, until };
    await setPassword(u, pw);
    users.push(u); users.sort((a, b) => a.name.localeCompare(b.name));
    setDirty(true); render();
    showCreds(u, pw, 'Hisob yaratildi');
    f.reset(); delete f.login.dataset.touched; f.pw.value = genPw();
  });

  // jadval amallari
  $('#list').addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const u = users.find((x) => x.login === (b.dataset.edit || b.dataset.reset || b.dataset.del)); if (!u) return;
    if (b.dataset.reset) {
      const pw = genPw(); await setPassword(u, pw); setDirty(true); showCreds(u, pw, 'Yangi parol');
    } else if (b.dataset.del) {
      const body = Z.modal('Hisobni o‘chirish', `<p><b>${esc(u.name)}</b> (${esc(u.login)}) hisobi o‘chiriladi. Fayl saytga yuklangach, bu o‘quvchi kira olmaydi.</p><div class="row"><button class="btn btn-danger" type="button" data-yes>Hisobni o‘chirish</button><button class="btn btn-ghost" type="button" data-no>Bekor qilish</button></div>`);
      $('[data-no]', body).addEventListener('click', Z.closeModal);
      $('[data-yes]', body).addEventListener('click', () => { users = users.filter((x) => x !== u); setDirty(true); render(); Z.closeModal(); Z.toast('Hisob o‘chirildi'); });
    } else {
      const body = Z.modal('Hisobni tahrirlash', `<form class="stack" id="ed">
        <label class="lbl">Ism va familiya<input class="field" name="name" value="${esc(u.name)}"></label>
        <p class="muted small">Login: <b>${esc(u.login)}</b></p>
        <fieldset class="lbl access-set"><legend>Ochiladigan bo‘limlar</legend>${Object.keys(NAMES).map((k) => `<label class="check"><input type="checkbox" name="access" value="${k}"${(u.access || []).includes(k) ? ' checked' : ''}> ${NAMES[k]}</label>`).join('')}</fieldset>
        <label class="lbl">Amal qilish muddati (bo‘sh — cheksiz)<input class="field" type="date" name="until" value="${esc(u.until || '')}"></label>
        <button class="btn btn-primary" type="submit">O‘zgarishlarni saqlash</button></form>`);
      $('#ed', body).addEventListener('submit', (ev) => {
        ev.preventDefault();
        const d = new FormData(ev.target);
        u.name = String(d.get('name')).trim() || u.name; u.access = d.getAll('access'); u.until = String(d.get('until') || '');
        setDirty(true); render(); Z.closeModal(); Z.toast('O‘zgarishlar saqlandi');
      });
    }
  });

  $('#q').addEventListener('input', render);
  $('#download').addEventListener('click', () => {
    const json = JSON.stringify({ updated: new Date().toISOString().slice(0, 10), users }, null, 2) + '\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = 'accounts.json'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setDirty(false); Z.toast('accounts.json yuklab olindi — endi GitHub’ga joylang');
  });
  const valid = (j) => j && Array.isArray(j.users) && j.users.every((u) => u && typeof u.login === 'string' && typeof u.hash === 'string' && typeof u.salt === 'string');
  $('#import').addEventListener('change', async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try { const j = JSON.parse(await file.text()); if (!valid(j)) throw new Error(); users = j.users; setDirty(true); render(); Z.toast(`${users.length} ta hisob ochildi`); }
    catch { Z.toast('Fayl noto‘g‘ri: accounts.json formatida emas'); }
    e.target.value = '';
  });
  async function load() {
    try {
      const r = await fetch('accounts.json', { cache: 'no-store' });
      const j = r.ok ? await r.json() : { users: [] };
      users = valid(j) ? j.users : []; setDirty(false); render();
    } catch { users = []; render(); Z.toast('Saytdagi accounts.json o‘qilmadi — fayldan oching'); }
  }
  $('#reload').addEventListener('click', () => { if (!dirty || confirm('Saqlanmagan o‘zgarishlar yo‘qoladi. Davom etasizmi?')) load(); });
  load();
})();

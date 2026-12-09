/* Boshqaruv paneli: statistika, foydalanuvchilar (admin / ustoz / o'quvchi), faollik lentasi.
   Huquqlar serverda tekshiriladi (supabase.sql); bu yerda faqat ko'rsatish uchun yashiriladi. */
(() => {
  const { $, $$, esc } = Z;
  const u = Z.guard(null, ['admin', 'teacher']);
  if (!u) return;
  const isAdmin = u.role === 'admin';
  const can = (p) => isAdmin || !!u.perms[p];
  const ROLE = { admin: 'Admin', teacher: 'Ustoz', student: 'O‘quvchi' };
  const PERMS = [['create', 'O‘quvchi qo‘shish'], ['edit', 'O‘quvchi ruxsati va muddatini o‘zgartirish'], ['password', 'O‘quvchiga yangi parol berish'], ['delete', 'O‘quvchini o‘chirish'], ['stats', 'Statistika va natijalarni ko‘rish']];
  const DAY = 864e5;
  let people = [], acts = [], roleF = '';

  const byId = (id) => people.find((p) => p.id === id);
  const hm = (d) => d.toTimeString().slice(0, 5);
  function when(t) {
    const d = new Date(t), diff = Date.now() - d;
    if (diff < 6e4) return 'hozirgina';
    if (diff < 36e5) return Math.floor(diff / 6e4) + ' daqiqa oldin';
    if (d.toDateString() === new Date().toDateString()) return 'bugun ' + hm(d);
    if (d.toDateString() === new Date(Date.now() - DAY).toDateString()) return 'kecha ' + hm(d);
    return Z.date(d) + ' ' + hm(d);
  }
  const genPw = () => { const A = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return [...crypto.getRandomValues(new Uint32Array(10))].map((x) => A[x % A.length]).join(''); };
  const slug = (s) => s.toLowerCase().replace(/[ʻ‘’'`]/g, '').normalize('NFKD').replace(/[^\w\s.-]/g, '').trim().split(/\s+/).slice(0, 2).join('.').slice(0, 32);
  // natija satridan foiz: "6/7" yoki IELTS band "7.0" (9 dan)
  function pct(s) {
    const m = String(s).match(/(\d+)\s*\/\s*(\d+)/);
    if (m && +m[2]) return +m[1] / +m[2];
    const b = String(s).match(/(\d(?:\.\d)?)\s*$/);
    return b && +b[1] <= 9 ? +b[1] / 9 : null;
  }
  const avgPct = (list) => { const ps = list.map((x) => pct(x.score)).filter((x) => x != null); return ps.length ? Math.round(ps.reduce((s, x) => s + x, 0) / ps.length * 100) : null; };
  const accessChips = (p) => p.role !== 'student' ? '<span class="chip">hammasi</span>'
    : (p.access || []).map((a) => `<span class="chip chip-${a}">${a.toUpperCase()}</span>`).join(' ') || '<span class="muted small">yo‘q</span>';
  const expired = (p) => p.until && p.until < new Date().toISOString().slice(0, 10);

  // ---------- yuklash ----------
  async function load() {
    const days = +$('#period').value;
    const since = days === 1 ? new Date(new Date().setHours(0, 0, 0, 0)) : new Date(Date.now() - days * DAY);
    try {
      people = await Z.api('/rest/v1/profiles?select=id,login,name,role,access,until,teacher_id,perms,created_at&order=name');
      acts = [];
      if (can('stats')) {
        // Supabase bir so'rovda ko'pi bilan 1000 qator beradi — sahifalab olamiz
        for (let i = 0; i < 20; i++) {
          const part = await Z.api(`/rest/v1/activity?select=user_id,kind,section,title,score,created_at&created_at=gte.${since.toISOString()}&order=created_at.desc`, { headers: { Range: `${i * 1000}-${i * 1000 + 999}` } });
          acts.push(...part);
          if (part.length < 1000) break;
        }
      }
    } catch (e) { Z.toast(e.message); return; }
    kpi(); stats(); users(); feed();
  }

  function kpi() {
    const st = people.filter((p) => p.role === 'student');
    const ids = new Set(st.map((p) => p.id));
    const sa = acts.filter((a) => ids.has(a.user_id));
    const tiles = [[st.length, 'o‘quvchi'], [new Set(sa.map((a) => a.user_id)).size, 'davrda faol'], [sa.filter((a) => a.kind === 'login').length, 'kirish'], [sa.filter((a) => a.kind === 'result').length, 'bajarilgan mashq']];
    $('#kpi').innerHTML = tiles.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('');
  }

  // ---------- statistika ----------
  function summary(p) {
    const a = acts.filter((x) => x.user_id === p.id);
    const res = a.filter((x) => x.kind === 'result');
    return {
      a, res, last: a[0]?.created_at, lastLogin: a.find((x) => x.kind === 'login')?.created_at,
      logins: a.filter((x) => x.kind === 'login').length,
      views: a.filter((x) => x.kind === 'view' && x.title !== 'Sahifa ochildi').length,
      avg: avgPct(res)
    };
  }
  function status(s) {
    if (!s.last) return '<span class="chip chip-bad">kirmagan</span>';
    return Date.now() - new Date(s.last) < 3 * DAY ? '<span class="chip chip-ok">faol</span>' : '<span class="chip chip-warn">sustlashgan</span>';
  }
  function stats() {
    const box = $('#stats-list');
    if (!can('stats')) { box.innerHTML = '<div class="empty"><h3 class="h4">Statistika sizga ochilmagan</h3><p>Admin “Statistika va natijalarni ko‘rish” huquqini berishi kerak.</p></div>'; $('#by-section').innerHTML = $('#by-day').innerHTML = ''; return; }
    const q = $('#q-stats').value.trim().toLowerCase();
    const rows = people.filter((p) => p.role === 'student' && (!q || (p.name + ' ' + p.login).toLowerCase().includes(q)))
      .map((p) => ({ p, s: summary(p) }))
      .sort((x, y) => (y.s.last || '').localeCompare(x.s.last || ''));
    box.innerHTML = rows.length ? `<div class="table-wrap"><table class="table table-click"><thead><tr><th>O‘quvchi</th><th>Ustoz</th><th>Oxirgi kirish</th><th>Kirish</th><th>Ochgan darslar</th><th>Mashqlar</th><th>O‘rtacha natija</th><th>Holat</th></tr></thead><tbody>${rows.map(({ p, s }) => `<tr data-id="${p.id}" tabindex="0">
      <td><b>${esc(p.name)}</b><br><span class="small muted">${esc(p.login)}</span></td>
      <td>${esc(byId(p.teacher_id)?.name || '—')}</td>
      <td>${s.lastLogin ? when(s.lastLogin) : '—'}</td><td>${s.logins}</td><td>${s.views}</td><td>${s.res.length}</td>
      <td>${s.avg == null ? '—' : `<div class="meter"><i style="width:${s.avg}%"></i></div><span class="small">${s.avg}%</span>`}</td>
      <td>${status(s)}</td></tr>`).join('')}</tbody></table></div>`
      : '<div class="empty"><h3 class="h4">O‘quvchi topilmadi</h3><p>“Foydalanuvchilar” bo‘limida o‘quvchi qo‘shing.</p></div>';

    const ids = new Set(people.filter((p) => p.role === 'student').map((p) => p.id));
    const sa = acts.filter((a) => ids.has(a.user_id));
    const secs = ['English Class', 'CEFR', 'IELTS'].map((k) => {
      const r = sa.filter((a) => a.section === k), res = r.filter((a) => a.kind === 'result'), av = avgPct(res);
      return [k, r.filter((a) => a.kind === 'view').length, res.length, av == null ? '—' : av + '%'];
    });
    $("#by-section").innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>Bo‘lim</th><th>Ko‘rishlar</th><th>Mashqlar</th><th>O‘rtacha</th></tr></thead><tbody>${secs.map((r) => `<tr>${r.map((c, i) => `<td>${i ? c : `<b>${c}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

    const n = Math.min(+$('#period').value, 30), days = [];
    for (let i = n - 1; i >= 0; i--) { const d = new Date(Date.now() - i * DAY); days.push([d.toDateString(), `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`]); }
    const cnt = days.map(([k]) => new Set(sa.filter((a) => new Date(a.created_at).toDateString() === k).map((a) => a.user_id)).size);
    const max = Math.max(1, ...cnt), step = Math.ceil(n / 8);
    $('#by-day').innerHTML = `<div class="bars" role="img" aria-label="Kunlik faol o‘quvchilar: ${days.map(([, l], i) => `${l} — ${cnt[i]}`).join(', ')}">${days.map(([, l], i) => `<div class="bar-col"><span class="small">${cnt[i] || ''}</span><i style="height:${Math.round(cnt[i] / max * 100)}%"></i><span class="small muted">${(n - 1 - i) % step ? '' : l}</span></div>`).join('')}</div><p class="small muted">Har kuni nechta o‘quvchi platformada faol bo‘lgan.</p>`;
  }
  const KIND = { login: 'Kirdi', view: 'Ochdi', result: 'Natija' };
  const tlItem = (a, who) => `<li class="tl-${a.kind}"><span class="small muted">${when(a.created_at)}</span><span>${who ? `<b>${esc(who)}</b> · ` : ''}<b>${KIND[a.kind]}</b>${a.section ? ' · ' + esc(a.section) : ''}${a.title && a.title !== 'Sahifa ochildi' ? ' — ' + esc(a.title) : ''}${a.score ? ` <span class="chip chip-ok">${esc(a.score)}</span>` : ''}</span></li>`;
  function detail(id) {
    const p = byId(id), s = summary(p);
    Z.modal(p.name, `<div class="stats">${[[s.logins, 'kirish'], [s.views, 'ochgan dars'], [s.res.length, 'mashq'], [s.avg == null ? '—' : s.avg + '%', 'o‘rtacha natija']].map(([n, l]) => `<div class="stat stat-light"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
      <p class="small muted">Login: <b>${esc(p.login)}</b> · Bo‘limlar: ${accessChips(p)} · Muddat: ${p.until ? Z.date(p.until) : 'cheksiz'}</p>
      <h4>Tarix (tanlangan davr)</h4>
      ${s.a.length ? `<ol class="timeline">${s.a.slice(0, 150).map((a) => tlItem(a)).join('')}</ol>` : '<div class="empty"><p>Bu davrda harakat yo‘q.</p></div>'}`, true);
  }

  // ---------- foydalanuvchilar ----------
  const mine = (p) => isAdmin || (p.role === 'student' && p.teacher_id === u.id);
  function users() {
    const q = $('#q-users').value.trim().toLowerCase();
    const list = people.filter((p) => (!roleF || p.role === roleF) && (!q || (p.name + ' ' + p.login).toLowerCase().includes(q)));
    $('#add').hidden = !can('create');
    const act = (p) => [
      mine(p) && can('edit') && `<button class="btn btn-ghost btn-sm" data-edit="${p.id}">Tahrirlash</button>`,
      mine(p) && can('password') && `<button class="btn btn-ghost btn-sm" data-pw="${p.id}">Yangi parol</button>`,
      p.id !== u.id && mine(p) && can('delete') && `<button class="btn btn-ghost btn-sm danger" data-del="${p.id}">O‘chirish</button>`
    ].filter(Boolean).join('');
    const who = (p) => p.role === 'student' ? esc(byId(p.teacher_id)?.name || '—')
      : p.role === 'teacher' ? (PERMS.filter(([k]) => p.perms?.[k]).map(([, l]) => esc(l)).join(', ') || '<span class="muted">huquq berilmagan</span>') : 'to‘liq huquq';
    $('#users-list').innerHTML = list.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>Ism / login</th><th>Rol</th><th>Bo‘limlar</th><th>Ustoz / huquqlar</th><th>Muddat</th><th><span class="sr">Amallar</span></th></tr></thead><tbody>${list.map((p) => `<tr>
      <td><b>${esc(p.name)}</b>${p.id === u.id ? ' <span class="chip">siz</span>' : ''}<br><span class="small muted">${esc(p.login)}</span></td>
      <td><span class="chip chip-role-${p.role}">${ROLE[p.role]}</span></td>
      <td>${accessChips(p)}</td>
      <td class="small">${who(p)}</td>
      <td>${p.until ? `<span class="${expired(p) ? 'chip chip-bad' : ''}">${Z.date(p.until)}</span>` : 'cheksiz'}</td>
      <td><div class="row row-end">${act(p)}</div></td></tr>`).join('')}</tbody></table></div>`
      : '<div class="empty"><h3 class="h4">Hech kim topilmadi</h3></div>';
  }

  function form(p) {
    const edit = !!p;
    p = p || { role: 'student', access: ['ielts', 'cefr'], perms: {}, teacher_id: isAdmin ? '' : u.id };
    const teachers = people.filter((x) => x.role === 'teacher');
    const body = Z.modal(edit ? 'Tahrirlash: ' + p.name : 'Yangi foydalanuvchi', `<form class="stack" novalidate>
      ${isAdmin ? `<fieldset class="lbl"><legend>Rol</legend><div class="row">${['student', 'teacher', 'admin'].map((r) => `<label class="check"><input type="radio" name="role" value="${r}"${p.role === r ? ' checked' : ''}${edit && p.id === u.id && r !== 'admin' ? ' disabled' : ''}> ${ROLE[r]}</label>`).join('')}</div></fieldset>` : ''}
      <label class="lbl">Ism va familiya<input class="field" name="name" required autocomplete="off" value="${esc(p.name || '')}"></label>
      ${edit ? '' : `<label class="lbl">Login<input class="field" name="login" required autocomplete="off" spellcheck="false" placeholder="ali.valiyev"></label>
      <label class="lbl">Parol<span class="pw"><input class="field" name="pw" required autocomplete="off" spellcheck="false" value="${genPw()}"><button type="button" data-gen>Yangisi</button></span></label>`}
      <fieldset class="lbl" data-for="student"><legend>Ochiladigan bo‘limlar</legend><div class="row">
        <label class="check"><input type="checkbox" name="access" value="ielts"${p.access?.includes('ielts') ? ' checked' : ''}> IELTS</label>
        <label class="check"><input type="checkbox" name="access" value="cefr"${p.access?.includes('cefr') ? ' checked' : ''}> CEFR</label></div></fieldset>
      ${isAdmin ? `<label class="lbl" data-for="student">Ustozi<select class="field" name="teacher"><option value="">— biriktirilmagan —</option>${teachers.map((t) => `<option value="${t.id}"${p.teacher_id === t.id ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select></label>
      <fieldset class="lbl" data-for="teacher"><legend>Ustoz huquqlari</legend><p class="small muted">Ustoz faqat o‘ziga biriktirilgan o‘quvchilar bilan ishlaydi.</p>${PERMS.map(([k, l]) => `<label class="check check-block"><input type="checkbox" name="perm" value="${k}"${p.perms?.[k] ? ' checked' : ''}> ${l}</label>`).join('')}</fieldset>` : ''}
      <label class="lbl">Amal qilish muddati (ixtiyoriy)<input class="field" type="date" name="until" value="${p.until || ''}"></label>
      <p class="err" role="alert"></p>
      <button class="btn btn-primary btn-block" type="submit">${edit ? 'Saqlash' : 'Yaratish'}</button></form>`);
    const f = $('form', body), err = $('.err', f);
    const role = () => (isAdmin ? $('[name=role]:checked', f).value : 'student');
    const sync = () => $$('[data-for]', f).forEach((el) => { el.hidden = el.dataset.for !== role(); });
    $$('[name=role]', f).forEach((r) => r.addEventListener('change', sync)); sync();
    if (!edit) {
      f.name.addEventListener('input', () => { if (!f.login.dataset.touched) f.login.value = slug(f.name.value); });
      f.login.addEventListener('input', () => { f.login.dataset.touched = 1; });
      $('[data-gen]', f).addEventListener('click', () => { f.pw.value = genPw(); });
    }
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); err.textContent = '';
      const r = role(), name = f.name.value.trim();
      const access = r === 'student' ? $$('[name=access]:checked', f).map((x) => x.value) : [];
      const perms = r === 'teacher' ? Object.fromEntries($$('[name=perm]', f).map((x) => [x.value, x.checked])) : {};
      const teacher = r === 'student' ? (isAdmin ? f.teacher.value || null : u.id) : null;
      const until = f.until.value || null;
      if (name.length < 2) { err.textContent = 'Ismni kiriting.'; return; }
      const btn = $('[type=submit]', f); btn.disabled = true;
      try {
        if (edit) {
          await Z.rpc('zis_update_user', { p_id: p.id, p_name: name, p_role: r, p_access: access, p_until: until, p_teacher: teacher, p_perms: perms });
          Z.closeModal(); Z.toast('Saqlandi'); await load();
        } else {
          const lg = f.login.value.trim().toLowerCase(), pw = f.pw.value;
          if (!Z.LOGIN_RE.test(lg)) throw new Error('Login: 3–32 ta lotin harf, raqam, nuqta yoki chiziq.');
          if (pw.length < 8) throw new Error('Parol kamida 8 belgi bo‘lsin.');
          await Z.rpc('zis_create_user', { p_login: lg, p_password: pw, p_name: name, p_role: r, p_access: access, p_until: until, p_teacher: teacher, p_perms: perms });
          await load(); creds(name, lg, pw, 'Hisob yaratildi');
        }
      } catch (x) { err.textContent = x.message; btn.disabled = false; }
    });
  }

  function creds(name, login, pw, title) {
    const url = location.origin + location.pathname.replace(/[^/]*$/, '') + 'login.html';
    const body = Z.modal(title, `<p>Quyidagi ma’lumotni <b>${esc(name)}</b>ga bering. Parol keyin qayta ko‘rsatilmaydi.</p>
      <div class="creds"><div><span>Login</span><b>${esc(login)}</b></div><div><span>Parol</span><b>${esc(pw)}</b></div></div>
      <p class="small muted">Kirish manzili: ${esc(url)}</p>
      <button class="btn btn-primary" type="button" data-copy>Nusxa olish</button>`);
    $('[data-copy]', body).addEventListener('click', () => {
      navigator.clipboard?.writeText(`ZIS English\n${url}\nLogin: ${login}\nParol: ${pw}`).then(() => Z.toast('Nusxa olindi'), () => Z.toast('Nusxa olinmadi — qo‘lda ko‘chiring'));
    });
  }

  // ---------- faollik lentasi ----------
  function feed() {
    const box = $('#feed-list');
    if (!can('stats')) { box.innerHTML = '<div class="empty"><p>Faollikni ko‘rish huquqi berilmagan.</p></div>'; return; }
    const list = acts.slice(0, 200);
    box.innerHTML = list.length ? `<ol class="timeline">${list.map((a) => tlItem(a, byId(a.user_id)?.name || '—')).join('')}</ol>` : '<div class="empty"><p>Bu davrda harakat yo‘q.</p></div>';
  }

  // ---------- hodisalar ----------
  $('#who').textContent = `${ROLE[u.role]} · ${u.name}`;
  $('#lead').textContent = isAdmin ? 'Adminlar, ustozlar va o‘quvchilar; kim qachon kirgani, nima o‘qigani va natijalari.' : 'Sizga biriktirilgan o‘quvchilar: faolligi, natijalari va hisoblari.';
  Z.tabs($('#admin-tabs'));
  $$('#role-filter [data-r]').forEach((b) => b.addEventListener('click', () => {
    roleF = b.dataset.r; $$('#role-filter [data-r]').forEach((x) => x.setAttribute('aria-selected', x === b)); users();
  }));
  $('#q-users').addEventListener('input', users);
  $('#q-stats').addEventListener('input', stats);
  $('#period').addEventListener('change', load);
  $('#reload').addEventListener('click', load);
  $('#add').addEventListener('click', () => form());
  $('#stats-list').addEventListener('click', (e) => { const tr = e.target.closest('tr[data-id]'); if (tr) detail(tr.dataset.id); });
  $('#stats-list').addEventListener('keydown', (e) => { const tr = e.target.closest('tr[data-id]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); detail(tr.dataset.id); } });
  $('#users-list').addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const p = byId(b.dataset.edit || b.dataset.pw || b.dataset.del); if (!p) return;
    if (b.dataset.edit) form(p);
    if (b.dataset.pw) {
      if (!confirm(`${p.name} uchun yangi parol yaratilsinmi? Eski parol ishlamay qoladi.`)) return;
      const pw = genPw();
      try { await Z.rpc('zis_set_password', { p_id: p.id, p_password: pw }); creds(p.name, p.login, pw, 'Yangi parol'); } catch (x) { Z.toast(x.message); }
    }
    if (b.dataset.del) {
      if (!confirm(`${p.name} (${p.login}) o‘chirilsinmi? Hisob va uning barcha natijalari butunlay o‘chadi.`)) return;
      try { await Z.rpc('zis_delete_user', { p_id: p.id }); Z.toast('O‘chirildi'); await load(); } catch (x) { Z.toast(x.message); }
    }
  });
  load();
})();

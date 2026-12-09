/* ZIS English — umumiy yadro: hisob va ruxsatlar, sarlavha/futer, modal, test dvigateli */
'use strict';
const Z = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch { /* storage blocked */ } }
  };
  const PAGE = location.pathname.split('/').pop() || 'index.html';
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const date = (t) => { const d = new Date(t); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; };

  // ---------- hisob: Supabase (login va parolni admin/ustoz beradi) ----------
  // Ochiq kalit (anon/publishable) — brauzer uchun mo'ljallangan; himoya Supabase RLS va SQL funksiyalarida (supabase.sql).
  const SB = { url: 'https://gugsyghrxkgflirtbhrb.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1Z3N5Z2hyeGtnZmxpcnRiaHJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4Mjc2MTgsImV4cCI6MjExMjQwMzYxOH0._tU40UvSYAmUqXAOMas8-t4q3yI6niW87T5DxuzSzug' };
  const LOGIN_RE = /^[a-z0-9._-]{3,32}$/;
  const SEC = { 'english-class.html': 'English Class', 'cefr.html': 'CEFR', 'ielts.html': 'IELTS' };
  const today = () => new Date().toISOString().slice(0, 10);
  const expired = (a) => !!a.until && a.until < today();
  const ERR = { 'Invalid login credentials': 'Login yoki parol noto‘g‘ri.' };
  async function token() {
    const t = store.get('zis.auth', null);
    if (!t) return null;
    if (t.expires_at * 1000 - 60000 > Date.now()) return t.access_token;
    try { saveAuth(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: t.refresh_token }) }, false)); }
    catch (e) { if (e.status) { store.del('zis.auth'); return null; } throw e; } // internet yo'q bo'lsa sessiya saqlanadi
    return store.get('zis.auth').access_token;
  }
  const saveAuth = (j) => store.set('zis.auth', { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: j.expires_at || Math.floor(Date.now() / 1000) + j.expires_in });
  async function api(path, opt = {}, auth = true) {
    if (!SB.url) throw new Error('Platforma hali sozlanmagan. IT bo‘limiga murojaat qiling.');
    const h = { apikey: SB.key, 'Content-Type': 'application/json', ...(opt.headers || {}) };
    const t = auth ? await token() : null;
    h.Authorization = 'Bearer ' + (t || SB.key);
    let r;
    try { r = await fetch(SB.url + path, { ...opt, headers: h }); } catch { throw new Error('Serverga ulanib bo‘lmadi. Internetni tekshiring.'); }
    const txt = await r.text();
    let j = null; try { j = txt ? JSON.parse(txt) : null; } catch { /* bo'sh javob */ }
    if (!r.ok) { const m = j?.message || j?.msg || j?.error_description || 'Xatolik yuz berdi.'; throw Object.assign(new Error(ERR[m] || m), { status: r.status }); }
    return j;
  }
  const rpc = (fn, args) => api('/rest/v1/rpc/' + fn, { method: 'POST', body: JSON.stringify(args || {}) });
  const profile = async (id) => (await api(`/rest/v1/profiles?id=eq.${id}&select=id,login,name,role,access,until,perms`))[0] || null;
  const sess = (p) => ({ id: p.id, login: p.login, name: p.name, role: p.role, access: p.access || [], until: p.until || '', perms: p.perms || {} });
  async function login(lg, pw) {
    lg = String(lg || '').trim().toLowerCase();
    if (!lg || !pw) throw new Error('Login va parolni kiriting.');
    if (!LOGIN_RE.test(lg)) throw new Error('Login yoki parol noto‘g‘ri.');
    let j;
    try { j = await api('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: lg + '@zis.local', password: pw }) }, false); }
    catch (e) { throw e.status === 400 ? new Error('Login yoki parol noto‘g‘ri.') : e; }
    saveAuth(j);
    const p = await profile(j.user.id);
    if (!p) { store.del('zis.auth'); throw new Error('Hisob topilmadi. IT bo‘limiga murojaat qiling.'); }
    if (expired(p)) { store.del('zis.auth'); throw new Error('Hisobingiz muddati tugagan. IT bo‘limiga murojaat qiling.'); }
    store.set('zis.session', sess(p));
    await log('login');
  }
  function logout() {
    api('/auth/v1/logout', { method: 'POST' }).catch(() => {});
    store.del('zis.session'); store.del('zis.auth');
    setTimeout(() => { location.href = 'index.html'; }, 150);
  }
  function me() {
    const s = store.get('zis.session', null);
    if (!s || !s.login) return null;
    const d = store.get('zis.data.' + s.login, {});
    return { ...s, results: d.results || [], prefs: d.prefs || {} };
  }
  // natijalar keshi shu qurilmada; asl nusxasi serverdagi activity jadvalida
  function update(fn) {
    const s = store.get('zis.session', null);
    if (!s) return null;
    const k = 'zis.data.' + s.login, d = store.get(k, {});
    d.results = d.results || []; d.prefs = d.prefs || {};
    fn(d); store.set(k, d); return d;
  }
  // faollik jurnali: kirish, ochilgan dars, natija (admin va ustoz statistikasi uchun)
  function log(kind, section = SEC[PAGE] || '', title = '', score = '') {
    const s = store.get('zis.session', null);
    if (!s?.id) return Promise.resolve();
    const body = { user_id: s.id, kind, section: String(section).slice(0, 40), title: String(title).slice(0, 160), score: String(score).slice(0, 80) };
    return api('/rest/v1/activity', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(body) }).catch(() => {});
  }
  const staff = (u) => !!u && (u.role === 'admin' || u.role === 'teacher');
  const hasSub = (u, k) => !!(u && !expired(u) && (staff(u) || (u.access || []).includes(k)));
  const tables = new Set();
  // admin hisobni o'chirsa yoki ruxsatni o'zgartirsa — sessiya shu yerda yangilanadi; natijalar serverdan olinadi
  async function refresh() {
    const s = store.get('zis.session', null);
    if (!s) return;
    let p, r;
    try {
      p = await profile(s.id);
      if (p) r = await api(`/rest/v1/activity?user_id=eq.${s.id}&kind=eq.result&select=section,title,score,created_at&order=created_at.desc&limit=80`);
    } catch (e) { if (e.status !== 401) return; p = null; } // internet yo'q: sessiya saqlanadi
    if (!p || expired(p)) { store.del('zis.session'); store.del('zis.auth'); location.replace('login.html?ended=1'); return; }
    update((d) => { d.results = r.map((x) => ({ section: x.section, title: x.title, score: x.score, at: Date.parse(x.created_at) })); });
    tables.forEach((el) => el.isConnected && resultsTable(el, el._sec));
    const n = sess(p);
    if (JSON.stringify(n) !== JSON.stringify(s)) { store.set('zis.session', n); location.reload(); }
  }
  const addResult = (section, title, score) => { update((d) => { d.results.unshift({ section, title, score, at: Date.now() }); d.results = d.results.slice(0, 80); }); log('result', section, title, score); };
  function resultsTable(el, section) {
    el._sec = section; tables.add(el);
    const r = (me()?.results || []).filter((x) => !section || x.section === section);
    el.innerHTML = r.length
      ? `<div class="table-wrap"><table class="table"><thead><tr><th>Sana</th>${section ? '' : '<th>Bo‘lim</th>'}<th>Mashq</th><th>Natija</th></tr></thead><tbody>${r.map((x) => `<tr><td>${date(x.at)}</td>${section ? '' : `<td>${esc(x.section)}</td>`}<td>${esc(x.title)}</td><td><b>${esc(x.score)}</b></td></tr>`).join('')}</tbody></table></div>`
      : '<div class="empty"><h3 class="h4">Hali natija yo‘q</h3><p>Test yoki mashqni bajaring — natijalar shu yerda paydo bo‘ladi.</p></div>';
  }
  const pref = (k, v) => v === undefined ? (me()?.prefs?.[k]) : update((d) => { d.prefs[k] = v; });

  // Himoyalangan sahifa: login (va bo'lim ruxsati yoki rol) bo'lmasa yo'naltiradi
  function guard(k, roles) {
    const u = me();
    if (!u || !store.get('zis.auth', null)) { store.del('zis.session'); location.replace('login.html?next=' + encodeURIComponent(PAGE)); return null; }
    if (k && !hasSub(u, k)) { location.replace('dashboard.html?need=' + k); return null; }
    if (roles && !roles.includes(u.role)) { location.replace('dashboard.html'); return null; }
    document.documentElement.classList.remove('locked');
    refresh();
    return u;
  }
  const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

  // ---------- sarlavha va futer ----------
  const LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" role="img" aria-label="login kerak"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  function chrome() {
    const u = me();
    const link = (href, label, extra = '') => `<a href="${href}"${PAGE === href ? ' aria-current="page"' : ''}>${label}${extra}</a>`;
    const h = $('#hdr');
    if (h) {
      h.className = 'hdr';
      h.innerHTML = `<div class="wrap">
        <a class="logo" href="index.html"><span class="logo-mark">Z</span>ZIS English</a>
        <button class="btn btn-sm btn-line-w menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menyu</button>
        <nav class="nav" id="nav" aria-label="Asosiy menyu">${link('index.html', 'Bosh sahifa')}${link('english-class.html', 'English Class')}${link('cefr.html', 'CEFR', hasSub(u, 'cefr') ? '' : LOCK)}${link('ielts.html', 'IELTS', hasSub(u, 'ielts') ? '' : LOCK)}</nav>
        <div class="hdr-actions">${u
          ? `${staff(u) ? '<a class="btn btn-sm btn-line-w" href="admin.html">Boshqaruv</a>' : ''}<a class="btn btn-sm btn-line-w" href="dashboard.html"><span class="avatar">${esc(initials(u.name))}</span>Kabinet</a><button class="btn btn-sm btn-lime" type="button" data-logout>Chiqish</button>`
          : '<a class="btn btn-sm btn-lime" href="login.html">Kirish</a>'}</div>
      </div>`;
      const mb = $('.menu-btn', h);
      mb.addEventListener('click', () => { const o = h.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    }
    const f = $('#ftr');
    if (f) {
      f.className = 'ftr';
      f.innerHTML = `<div class="wrap ftr-grid">
        <div><a class="logo" href="index.html"><span class="logo-mark">Z</span>ZIS English</a><p>Maktab darslaridan CEFR va IELTS sertifikatigacha — ingliz tilini bosqichma-bosqich o‘rganish platformasi.</p></div>
        <nav aria-label="Bo‘limlar"><h2>Bo‘limlar</h2><a href="english-class.html">English Class</a><a href="cefr.html">CEFR</a><a href="ielts.html">IELTS</a></nav>
        <nav aria-label="Hisob"><h2>Hisob</h2>${u ? '<a href="dashboard.html">Kabinet</a><button type="button" data-logout>Chiqish</button>' : '<a href="login.html">Kirish</a><span class="ftr-note">Login va parolni maktab IT bo‘limi beradi.</span>'}</nav>
      </div>
      <div class="wrap ftr-word" aria-hidden="true">Speak up.</div>
      <div class="wrap ftr-bottom"><span>© ${new Date().getFullYear()} ZIS English. All rights reserved.</span><span>Developed by <strong>IT Department</strong></span></div>`;
    }
    $$('[data-logout]').forEach((b) => b.addEventListener('click', logout));
    if (u) $$('[data-auth-cta]').forEach((a) => { a.href = 'dashboard.html'; a.textContent = 'Kabinetga o‘tish'; });
  }

  // ---------- modal, toast ----------
  let cleanups = [];
  const runCleanups = () => { cleanups.forEach((f) => f()); cleanups = []; if ('speechSynthesis' in window) speechSynthesis.cancel(); };
  const onClose = (f) => cleanups.push(f);
  function modal(title, html, wide) {
    let d = $('#zmodal');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'zmodal'; d.className = 'modal'; document.body.append(d);
      d.addEventListener('close', runCleanups);
      d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    }
    runCleanups();
    d.classList.toggle('wide', !!wide);
    d.innerHTML = `<div class="modal-in"><div class="modal-hd"><h3>${esc(title)}</h3><button class="icon-btn" type="button" data-close aria-label="Yopish">×</button></div><div class="modal-bd"></div></div>`;
    const bd = $('.modal-bd', d);
    if (typeof html === 'string') bd.innerHTML = html; else if (html) bd.append(html);
    $('[data-close]', d).addEventListener('click', () => d.close());
    if (!d.open) d.showModal();
    if (SEC[PAGE]) log('view', SEC[PAGE], title);
    return bd;
  }
  const closeModal = () => { const d = $('#zmodal'); if (d && d.open) d.close(); };
  function toast(msg) {
    let t = $('#ztoast');
    if (!t) { t = document.createElement('div'); t.id = 'ztoast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // ---------- ovoz ----------
  function speak(text, rate = 0.92) {
    if (!('speechSynthesis' in window)) { toast('Brauzeringiz ovozli o‘qishni qo‘llamaydi.'); return; }
    speechSynthesis.cancel();
    const vs = speechSynthesis.getVoices();
    const v = vs.find((x) => /en[-_]GB/i.test(x.lang)) || vs.find((x) => /^en/i.test(x.lang));
    // uzun matnni gaplarga bo'lib navbatga qo'yamiz: Chrome uzun utterance'ni ~15 s da uzib qo'yadi
    (String(text).match(/[^.!?]+[.!?]*/g) || [text]).forEach((s) => {
      const u = new SpeechSynthesisUtterance(s.trim());
      u.lang = v ? v.lang : 'en-GB'; if (v) u.voice = v; u.rate = rate;
      speechSynthesis.speak(u);
    });
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  const SPK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const sayBtn = (text, label = 'Tinglash') => `<button type="button" class="say" data-say="${esc(text)}" aria-label="${esc(label)}: ${esc(text)}">${SPK}</button>`;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });

  // ---------- test dvigateli ----------
  // savol: {q, o:[variantlar], a:indeks} yoki {q, a:['javob', ...]} (yoziladigan) ; ixtiyoriy say: 'matn' (tinglash tugmasi)
  const norm = (s) => String(s).trim().toLowerCase().replace(/[.,!?'’"]/g, '').replace(/\s+/g, ' ');
  function quiz(root, qs, onDone, label = 'Javoblarni tekshirish') {
    const form = document.createElement('form'); form.className = 'quiz'; form.noValidate = true;
    form.innerHTML = qs.map((x, i) => `<fieldset class="q" data-i="${i}"><legend><span class="qn">${i + 1}</span><span>${esc(x.q)}</span>${x.say ? sayBtn(x.say, 'Eshitish') : ''}</legend>${x.o
      ? `<div class="opts">${x.o.map((o, j) => `<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}</div>`
      : `<input class="field" name="q${i}" autocomplete="off" spellcheck="false" placeholder="Javobingizni yozing" aria-label="${i + 1}-savol javobi">`}<p class="fb" hidden></p></fieldset>`).join('')
      + `<div class="quiz-ft"><button class="btn btn-primary" type="submit">${esc(label)}</button><p class="score" aria-live="polite"></p></div>`;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (form.dataset.done) return;
      let ok = 0;
      qs.forEach((x, i) => {
        const fs = $(`[data-i="${i}"]`, form), fb = $('.fb', fs);
        let right;
        if (x.o) {
          const c = $('input:checked', fs);
          right = !!c && +c.value === x.a;
          $$('.opt', fs).forEach((l, j) => { if (j === x.a) l.classList.add('is-right'); else if (c && +c.value === j) l.classList.add('is-wrong'); });
        } else {
          right = x.a.some((a) => norm(a) === norm($('input', fs).value));
        }
        fs.classList.add(right ? 'right' : 'wrong');
        fb.hidden = false; fb.textContent = right ? 'To‘g‘ri' : 'To‘g‘ri javob: ' + (x.o ? x.o[x.a] : x.a[0]);
        $$('input', fs).forEach((inp) => { inp.disabled = true; });
        if (right) ok++;
      });
      form.dataset.done = '1';
      const ft = $('.quiz-ft', form);
      $('.score', ft).textContent = `Natija: ${ok} / ${qs.length}`;
      const btn = $('button', ft);
      btn.textContent = 'Qayta ishlash'; btn.type = 'button';
      btn.addEventListener('click', () => { form.remove(); quiz(root, qs, onDone, label); }, { once: true });
      if (onDone) onDone(ok, qs.length, form);
      $('.score', ft).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    root.append(form);
    return form;
  }

  // ---------- taymer va ovoz yozish ----------
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  function timer(el, secs, onEnd) {
    let left = secs; el.classList.remove('done'); el.textContent = mmss(left);
    const h = setInterval(() => {
      left--; el.textContent = mmss(Math.max(left, 0));
      if (left <= 0) { clearInterval(h); el.classList.add('done'); if (onEnd) onEnd(); }
    }, 1000);
    onClose(() => clearInterval(h));
    return () => clearInterval(h);
  }
  function recorder(root) {
    root.innerHTML = '<div class="rec"><button type="button" class="btn btn-ghost btn-sm" data-rec>Ovozimni yozib olish</button><audio controls hidden></audio><span class="muted small" data-st></span></div>';
    const b = $('[data-rec]', root), a = $('audio', root), st = $('[data-st]', root);
    let mr = null, stream = null, chunks = [];
    const stop = () => { if (mr && mr.state !== 'inactive') mr.stop(); if (stream) stream.getTracks().forEach((t) => t.stop()); };
    onClose(stop);
    b.addEventListener('click', async () => {
      if (mr && mr.state === 'recording') { stop(); b.textContent = 'Qayta yozish'; return; }
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { st.textContent = 'Brauzeringiz ovoz yozishni qo‘llamaydi.'; return; }
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { st.textContent = 'Mikrofonga ruxsat berilmadi.'; return; }
      chunks = []; mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => { a.src = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })); a.hidden = false; st.textContent = 'Yozuvni tinglang va o‘zingizni baholang.'; };
      mr.start(); a.hidden = true; b.textContent = 'To‘xtatish'; st.textContent = 'Yozilmoqda…';
    });
  }

  // tabs: [data-tabs] ichidagi tugmalar [data-tab] → panel [data-panel]
  function tabs(root, onSwitch) {
    const btns = $$('[data-tab]', root);
    const show = (id) => {
      btns.forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === id));
      $$('[data-panel]', root).forEach((p) => { p.hidden = p.dataset.panel !== id; });
      if (onSwitch) onSwitch(id);
    };
    btns.forEach((b) => { b.setAttribute('role', 'tab'); b.type = 'button'; b.addEventListener('click', () => show(b.dataset.tab)); });
    show(btns[0].dataset.tab);
    return show;
  }

  // IELTS: to'g'ri javob ulushidan taxminiy band
  const BAND = [[0.95, 9], [0.88, 8.5], [0.8, 8], [0.72, 7.5], [0.63, 7], [0.55, 6.5], [0.45, 6], [0.37, 5.5], [0.3, 5], [0.22, 4.5], [0.15, 4], [0, 3.5]];
  const band = (r) => BAND.find(([t]) => r >= t)[1];
  const halfRound = (x) => Math.round(x * 2) / 2;
  const words = (s) => (String(s).trim().match(/\S+/g) || []).length;

  chrome();
  if (me() && SEC[PAGE]) log('view', SEC[PAGE], 'Sahifa ochildi');
  return { $, $$, esc, store, shuffle, date, api, rpc, LOGIN_RE, login, logout, me, staff, hasSub, log, addResult, resultsTable, pref, guard, chrome, modal, closeModal, onClose, toast, speak, sayBtn, quiz, timer, recorder, tabs, band, halfRound, words, PAGE };
})();

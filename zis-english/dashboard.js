/* Kabinet: admin ochib bergan IELTS va CEFR oynalari, statistika, natijalar */
(() => {
  const { $, esc } = Z;
  const u = Z.guard();
  if (!u) return;
  const INFO = {
    ielts: { name: 'IELTS', big: '9.0', href: 'ielts.html', text: 'Listening, Reading, Writing va Speaking mashqlari, to‘liq mock test, maqsad bal bo‘yicha reja.' },
    cefr: { name: 'CEFR', big: 'C1', href: 'cefr.html', text: 'Daraja testi, A1 dan C2 gacha olti bosqich va Multilevel formatidagi mock test.' }
  };
  const need = new URLSearchParams(location.search).get('need');
  const act = ['ielts', 'cefr'].filter((k) => Z.hasSub(u, k));
  const r = u.results || [];

  $('#hello').textContent = 'Salom, ' + u.name.split(' ')[0] + '!';
  $('#until').textContent = u.until ? 'Hisob ' + u.until.split('-').reverse().join('.') + ' gacha' : 'Login: ' + u.login;
  $('#summary').textContent = act.length === 2 ? 'Sizga IELTS va CEFR ochilgan. Bugun qaysi biridan boshlaymiz?'
    : act.length ? `Sizga ${INFO[act[0]].name} bo‘limi ochilgan.`
    : 'Hozircha sizga bo‘lim ochilmagan. IT bo‘limiga murojaat qiling — English Class esa doim ochiq.';

  // statistika: natijalardan hisoblanadi
  const lastNum = (s) => { const m = String(s).match(/(\d(?:\.\d)?)\s*$/); return m ? parseFloat(m[1]) : NaN; };
  const bands = r.filter((x) => x.section === 'IELTS').map((x) => lastNum(x.score)).filter((n) => !isNaN(n) && n <= 9);
  const lvl = r.find((x) => x.section === 'CEFR' && /Daraja testi|Multilevel/.test(x.title));
  const days = new Set(r.map((x) => new Date(x.at).toDateString())).size;
  const S = [[r.length, 'bajarilgan mashq'], [bands.length ? Math.max(...bands).toFixed(1) : '—', 'eng yuqori IELTS band'], [lvl ? String(lvl.score).slice(0, 2) : '—', 'CEFR darajasi'], [days, 'faol kun']];
  $('#stats').innerHTML = S.map(([n, l]) => `<div class="stat"><b>${esc(n)}</b><span>${l}</span></div>`).join('');

  const n = $('#need');
  if (need && INFO[need] && !Z.hasSub(u, need)) { n.hidden = false; n.textContent = `${INFO[need].name} bo‘limi sizga hali ochilmagan. Ochish uchun IT bo‘limiga murojaat qiling.`; }

  $('#cards').innerHTML = ['ielts', 'cefr'].map((k) => {
    const i = INFO[k], on = Z.hasSub(u, k);
    return `<article class="room room-${k}${on ? '' : ' is-locked'}${need === k ? ' need' : ''}" aria-labelledby="t-${k}">
      <div class="row"><span class="chip ${on ? 'chip-lime' : 'chip-w'}">${on ? 'Ochiq' : 'Yopiq'}</span></div>
      <div class="room-big" aria-hidden="true">${i.big}</div>
      <h2 id="t-${k}">${i.name}</h2>
      <p>${i.text}</p>
      ${on ? `<a class="btn btn-lime btn-lg" href="${i.href}">${i.name} bo‘limiga kirish</a>` : '<p class="room-lock">Bu bo‘limni IT bo‘limi ochib beradi.</p>'}
    </article>`;
  }).join('');
  Z.resultsTable($('#results'));
})();

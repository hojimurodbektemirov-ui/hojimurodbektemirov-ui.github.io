/* IELTS bo'limi (login + admin bergan IELTS ruxsati kerak) */
(() => {
  const { $, $$, esc } = Z;
  if (!Z.guard('ielts')) return;

  const BANDS = ['5.5', '6.0', '6.5', '7.0', '7.5', '8.0+'];
  const S = [
    { range: '4.0–5.0', name: 'Foundation', focus: 'Grammatika va lug‘at bazasi, imtihon formati bilan tanishish.', max: 5 },
    { range: '5.5–6.0', name: 'Intermediate', focus: 'Savol turlari strategiyasi, Task 1 va Task 2 tuzilishi.', max: 6 },
    { range: '6.5–7.0', name: 'Advanced', focus: 'Murakkab grammatika, topic vocabulary, vaqtni boshqarish.', max: 7 },
    { range: '7.5–9.0', name: 'Expert', focus: 'Band 8+ insho va nutq, nozik xatolarni tuzatish.', max: 9 }
  ];
  let band = Z.pref('ieltsBand') || '7.0';
  let mode = Z.pref('ieltsMode') || 'ac';

  // ---------- material ----------
  const SCRIPT = 'Good morning, everyone, and welcome to the Riverside Community Library. I would like to tell you a little about how the library works. First of all, membership is completely free for local residents. To join, you just need to bring a photo ID and proof of address, such as a recent bill. Our opening hours are nine a.m. to eight p.m., Monday to Friday. On Saturdays we open at ten and close at four p.m., and we are closed on Sundays. Members can borrow up to eight books at a time, for a period of three weeks. If you return a book late, there is a charge of twenty pence per day. The computer room used to be on the first floor, but it has now moved to the second floor, next to the study area. Finally, parents might be interested in our children’s reading club, which meets every Wednesday at four o’clock.';
  const LQ = [
    { q: 'Membership is free for local ______.', a: ['residents'] },
    { q: 'To join, bring a photo ID and proof of ______.', a: ['address'] },
    { q: 'On Saturdays the library closes at ______ p.m.', a: ['4', 'four'] },
    { q: 'Members can borrow up to ______ books at a time.', a: ['8', 'eight'] },
    { q: 'A late return costs ______ pence per day.', a: ['20', 'twenty'] },
    { q: 'Where is the computer room now?', o: ['Ground floor', 'First floor', 'Second floor', 'Basement'], a: 2 },
    { q: 'When does the children’s reading club meet?', o: ['Monday', 'Wednesday', 'Friday', 'Saturday'], a: 1 }
  ];
  const PASSAGE = [
    'In the past two decades, beekeeping has moved from the countryside onto the rooftops of cities such as London, Paris and New York. Hives can now be found on hotels, office blocks and even museums. Supporters claim that urban bees help to pollinate parks and gardens, and that the honey they produce has a distinctive flavour because it comes from such a wide variety of flowers.',
    'The trend has been driven partly by concern over the decline of bee populations worldwide. Many city dwellers see keeping a hive as a practical way to help. However, some scientists argue that this enthusiasm may be misplaced. A study conducted in London found that the number of hives in the city had more than doubled in ten years, while the amount of available flowers had not increased.',
    'This imbalance matters because honeybees compete with wild bees for the same nectar and pollen. Wild species, many of which are far more threatened than honeybees, may lose out when too many hives are concentrated in a small area. Researchers therefore suggest that cities should focus on planting more flowering plants rather than simply adding hives.',
    'Beekeeping associations have responded by offering training courses and encouraging new beekeepers to consider whether their neighbourhood can support another colony. Some have even proposed a registration system for urban hives, although no city has yet introduced one.'
  ];
  const TF = ['True', 'False', 'Not Given'];
  const RQ = [
    { q: 'Urban hives are found only on private houses.', o: TF, a: 1 },
    { q: 'Honey from city bees tastes the same as honey from the countryside.', o: TF, a: 1 },
    { q: 'The number of hives in London more than doubled in ten years.', o: TF, a: 0 },
    { q: 'Wild bees produce more honey than honeybees.', o: TF, a: 2 },
    { q: 'Many wild bee species are more endangered than honeybees.', o: TF, a: 0 },
    { q: 'According to researchers, cities should mainly…', o: ['add more hives', 'plant more flowers', 'ban beekeeping', 'import wild bees'], a: 1 },
    { q: 'What has no city done yet?', o: ['offered training courses', 'introduced hive registration', 'studied urban bees', 'sold local honey'], a: 1 }
  ];
  const CHART = `<svg viewBox="0 0 520 300" role="img" aria-label="Ustunli grafik: 2015 — 12%, 2018 — 25%, 2021 — 61%, 2024 — 74%" style="width:100%;max-width:520px;background:#fff;border:1px solid var(--line);border-radius:12px">
    <text x="20" y="28" font-size="14" font-weight="600" fill="#161A3A">Online ta’lim platformasidan foydalangan o‘quvchilar, %</text>
    ${[0, 25, 50, 75].map((v) => `<line x1="50" x2="500" y1="${260 - v * 2.6}" y2="${260 - v * 2.6}" stroke="#DFE3EE"/><text x="40" y="${264 - v * 2.6}" font-size="12" text-anchor="end" fill="#4F5577">${v}</text>`).join('')}
    ${[[2015, 12], [2018, 25], [2021, 61], [2024, 74]].map(([y, v], i) => `<rect x="${80 + i * 110}" y="${260 - v * 2.6}" width="60" height="${v * 2.6}" rx="4" fill="#C2410C"/><text x="${110 + i * 110}" y="${252 - v * 2.6}" font-size="13" font-weight="700" text-anchor="middle" fill="#161A3A">${v}%</text><text x="${110 + i * 110}" y="280" font-size="13" text-anchor="middle" fill="#4F5577">${y}</text>`).join('')}
  </svg>`;
  const T1 = {
    ac: { p: 'The chart shows the percentage of secondary school students in one country who used online learning platforms between 2015 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', extra: CHART },
    gt: { p: 'You recently bought a laptop online, but it arrived damaged. Write a letter to the company. In your letter: describe the problem, explain how it has affected you, and say what you would like the company to do.', extra: '' }
  };
  const T2 = 'Some people believe that university education should be free for everyone, while others think students should pay for it. Discuss both views and give your own opinion.';
  const P1 = ['Do you work or are you a student?', 'What do you like most about your hometown?', 'How do you usually spend your weekends?', 'Do you prefer reading books or watching films? Why?'];
  const P2 = ['Describe a teacher who has influenced you.', ['who this teacher was', 'what subject they taught', 'what they were like'], 'and explain why they influenced you.'];
  const P3 = ['What makes a good teacher?', 'Will technology replace teachers in the future?', 'How has education in your country changed in recent years?'];
  const VB = {
    Environment: 'deforestation:the cutting down of forests on a large scale;emissions:gases released into the air;renewable:able to be replaced naturally;biodiversity:the variety of plant and animal life;conservation:the protection of the natural environment;drought:a long period without rain',
    Technology: 'innovation:a new idea or method;automation:the use of machines to do work automatically;obsolete:no longer used because something newer exists;cybersecurity:the protection of computer systems from attack;breakthrough:an important discovery;user-friendly:easy to use',
    Education: 'curriculum:the subjects studied in a school;literacy:the ability to read and write;vocational:related to the skills needed for a job;tuition fees:money paid for teaching;critical thinking:the ability to analyse and judge ideas;rote learning:learning by repetition without understanding',
    Health: 'sedentary:involving a lot of sitting and little exercise;obesity:the condition of being very overweight;well-being:the state of being healthy and happy;preventive:intended to stop something before it happens;nutrition:the food necessary for health;epidemic:a widespread outbreak of disease',
    Work: 'workforce:all the people working in a country or company;job security:confidence that you will keep your job;remote working:working away from the office;burnout:exhaustion caused by too much work;entrepreneur:a person who starts a business;productivity:the rate at which work is done',
    Society: 'urbanisation:the growth of towns and cities;inequality:an unfair difference between groups;ageing population:a population with a rising average age;welfare:help given by the state to people in need;migration:the movement of people to a new place;community:a group of people living in one area'
  };
  const vb = (k) => VB[k].split(';').map((p) => { const i = p.indexOf(':'); return { e: p.slice(0, i), d: p.slice(i + 1) }; });

  // ---------- sahifa ----------
  function render() {
    $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    $('#mode-note').textContent = mode === 'ac' ? 'Academic: oliygoh va xorijda o‘qish uchun.' : 'General Training: ish va migratsiya uchun.';
    $('#bands').innerHTML = BANDS.map((b) => `<button type="button" data-band="${b}" aria-pressed="${b === band}">${b}</button>`).join('');
    const n = parseFloat(band), idx = S.findIndex((s) => n <= s.max);
    $('#stage-note').textContent = `Bosqich: ${S[idx].name} (${S[idx].range})`;
    $('#stages').innerHTML = S.map((s, i) => `<div class="stage ${i === idx ? 'now' : i < idx ? 'past' : ''}"><span class="muted small">${s.range}</span><h4>${s.name}</h4><span class="muted">${s.focus}</span></div>`).join('');
    const K = [['L', 'Listening', '7 savol · audio · ~10 daqiqa'], ['R', 'Reading', '1 matn · 7 savol · 20 daqiqa'], ['W', 'Writing', mode === 'ac' ? 'Task 1 grafik + Task 2 insho' : 'Task 1 xat + Task 2 insho'], ['S', 'Speaking', '3 qism · taymer · ovoz yozish']];
    $('#skills').innerHTML = K.map(([k, t, d]) => `<button class="mod" type="button" data-skill="${k}"><span class="mod-k">${k}</span><span><b>${t}</b><small>${d}</small></span></button>`).join('');
    Z.resultsTable($('#results'), 'IELTS');
  }
  const save = (title, score) => { Z.addResult('IELTS', title, score); render(); };
  const banner = (body, text) => { const r = document.createElement('p'); r.className = 'result'; r.textContent = text; body.prepend(r); };

  function listening(body) {
    body.insertAdjacentHTML('beforeend', `<div class="cue stack"><p>Audio bir marta to‘liq eshitiladi (haqiqiy imtihondagidek). Savollarni oldindan o‘qib oling, so‘ng “Audioni boshlash”ni bosing.</p><div class="row"><button class="btn btn-ielts" type="button" data-play>Audioni boshlash</button><button class="btn btn-ghost btn-sm" type="button" data-stop>To‘xtatish</button></div></div>`);
    const play = $('[data-play]', body);
    play.addEventListener('click', () => { Z.speak(SCRIPT, 0.9); play.disabled = true; play.textContent = 'Audio ijro etildi'; });
    $('[data-stop]', body).addEventListener('click', () => speechSynthesis.cancel());
  }
  const transcript = (body) => body.insertAdjacentHTML('beforeend', `<details class="card"><summary style="cursor:pointer;font-weight:600">Audio matnini ko‘rish</summary><p class="muted" style="margin-top:10px">${esc(SCRIPT)}</p></details>`);
  const passage = () => `<div class="passage"><h4 style="margin-bottom:10px">The buzz about urban beekeeping</h4>${PASSAGE.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;

  function selfAssess(body, crits, title) {
    body.insertAdjacentHTML('beforeend', `<div class="card stack"><h4>O‘z-o‘zini baholash</h4><p class="muted small">Har bir mezonni rasmiy band deskriptorlari bo‘yicha baholang.</p><div class="crit">${crits.map((c, i) => `<label class="lbl">${c}<select class="field" data-crit="${i}">${[4, 5, 6, 7, 8, 9].map((b) => `<option${b === 6 ? ' selected' : ''}>${b}</option>`).join('')}</select></label>`).join('')}</div><div class="row"><button class="btn btn-ielts" type="button" data-assess>Bandni hisoblash</button><span class="score" data-out></span></div></div>`);
    $('[data-assess]', body).addEventListener('click', () => {
      const v = $$('[data-crit]', body).map((s) => +s.value);
      const b = Z.halfRound(v.reduce((a, x) => a + x, 0) / v.length);
      $('[data-out]', body).textContent = `Taxminiy band: ${b.toFixed(1)}`;
      save(title, b.toFixed(1)); Z.toast('Natija saqlandi');
    });
  }

  function writing(body) {
    const t1 = T1[mode];
    body.innerHTML = `<div class="tabs" role="tablist"><button data-tab="1">Task 1</button><button data-tab="2">Task 2</button></div>
      ${[[1, t1.p, t1.extra, 150, 20], [2, T2, '', 250, 40]].map(([n, p, ex, min, mins]) => `<div data-panel="${n}" class="stack">
        <p style="font-weight:600">${esc(p)}</p>${ex}
        <div class="row"><span class="clock" data-clock="${n}">${String(mins).padStart(2, '0')}:00</span><button class="btn btn-ghost btn-sm" type="button" data-start="${n}" data-mins="${mins}">Vaqtni boshlash (${mins} daqiqa)</button></div>
        <textarea class="field" data-ta="${n}" aria-label="Task ${n} javobi" placeholder="Javobingizni shu yerga yozing…">${esc(Z.pref('ieltsW' + n + mode) || '')}</textarea>
        <div class="row"><span class="chip" data-wc="${n}" data-min="${min}"></span><span class="spacer"></span><button class="btn btn-ghost btn-sm" type="button" data-save="${n}">Qoralamani saqlash</button></div>
      </div>`).join('')}`;
    Z.tabs(body);
    $$('[data-ta]', body).forEach((ta) => {
      const n = ta.dataset.ta, wc = $(`[data-wc="${n}"]`, body), min = +wc.dataset.min;
      const upd = () => { const c = Z.words(ta.value); wc.textContent = `${c} so‘z · kamida ${min}`; wc.className = 'chip' + (c >= min ? ' chip-ok' : ''); };
      ta.addEventListener('input', upd); upd();
      $(`[data-save="${n}"]`, body).addEventListener('click', () => { Z.pref('ieltsW' + n + mode, ta.value); Z.toast(`Task ${n} qoralamasi saqlandi`); });
      $(`[data-start="${n}"]`, body).addEventListener('click', (e) => { e.target.disabled = true; Z.timer($(`[data-clock="${n}"]`, body), +e.target.dataset.mins * 60, () => Z.toast(`Task ${n} vaqti tugadi`)); });
    });
    selfAssess(body, ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammar Range & Accuracy'], 'Writing (o‘z bahosi)');
  }

  function speaking(body) {
    const q = (list) => `<ol style="margin:0;padding-left:20px;display:grid;gap:8px">${list.map((x) => `<li><span class="row" style="flex-wrap:nowrap">${Z.sayBtn(x, 'Savolni eshitish')}<span>${esc(x)}</span></span></li>`).join('')}</ol>`;
    body.innerHTML = `<div class="tabs" role="tablist"><button data-tab="1">Part 1</button><button data-tab="2">Part 2</button><button data-tab="3">Part 3</button></div>
      <div data-panel="1" class="stack"><p class="muted">Har bir savolga 20–30 soniya javob bering.</p>${q(P1)}</div>
      <div data-panel="2" class="stack"><div class="cue"><b>${esc(P2[0])}</b><p class="muted" style="margin-top:6px">You should say:</p><ul>${P2[1].map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin-top:6px">${esc(P2[2])}</p></div>
        <div class="row"><span class="clock" id="sp-clk">01:00</span><button class="btn btn-ielts" type="button" id="sp-go">Tayyorlanishni boshlash (1 daqiqa)</button><span class="muted small" id="sp-st"></span></div></div>
      <div data-panel="3" class="stack"><p class="muted">Fikringizni sabab va misol bilan kengaytiring.</p>${q(P3)}</div>
      <div id="sp-rec"></div>`;
    Z.tabs(body);
    $('#sp-go', body).addEventListener('click', (e) => {
      e.target.disabled = true; const st = $('#sp-st', body), clk = $('#sp-clk', body);
      st.textContent = 'Tayyorlaning: qisqa eslatma yozing.';
      Z.timer(clk, 60, () => { st.textContent = 'Gapiring! 2 daqiqa.'; Z.timer(clk, 120, () => { st.textContent = 'Vaqt tugadi.'; }); });
    });
    Z.recorder($('#sp-rec', body));
    selfAssess(body, ['Fluency & Coherence', 'Lexical Resource', 'Grammar Range & Accuracy', 'Pronunciation'], 'Speaking (o‘z bahosi)');
  }

  function skill(k) {
    if (k === 'L') {
      const body = Z.modal('Listening · Section 2', '', true);
      listening(body);
      Z.quiz(body, LQ, (ok, n) => { const b = Z.band(ok / n); save('Listening', b.toFixed(1)); banner(body, `To‘g‘ri: ${ok}/${n} — taxminiy band ${b.toFixed(1)}`); transcript(body); });
    } else if (k === 'R') {
      const body = Z.modal('Reading · Passage 1', `<div class="row"><span class="muted">Qolgan vaqt</span><span class="clock" id="rclk"></span></div>${passage()}`, true);
      const form = Z.quiz(body, RQ, (ok, n) => { stop(); const b = Z.band(ok / n); save('Reading', b.toFixed(1)); banner(body, `To‘g‘ri: ${ok}/${n} — taxminiy band ${b.toFixed(1)}`); });
      const stop = Z.timer($('#rclk', body), 20 * 60, () => form.requestSubmit());
    } else if (k === 'W') writing(Z.modal(`Writing · ${mode === 'ac' ? 'Academic' : 'General Training'}`, '', true));
    else speaking(Z.modal('Speaking', '', true));
  }

  function mock() {
    const body = Z.modal('IELTS mock test · Listening + Reading', `<div class="row"><span class="muted">Qolgan vaqt</span><span class="clock" id="mclk"></span></div><h3>1-qism: Listening</h3>`, true);
    listening(body);
    body.insertAdjacentHTML('beforeend', `<h3>2-qism: Reading</h3>${passage()}`);
    const form = Z.quiz(body, [...LQ, ...RQ], (ok, n, f) => {
      stop();
      const right = $$('.q', f).map((q) => q.classList.contains('right'));
      const lb = Z.band(right.slice(0, LQ.length).filter(Boolean).length / LQ.length);
      const rb = Z.band(right.slice(LQ.length).filter(Boolean).length / RQ.length);
      const ov = Z.halfRound((lb + rb) / 2);
      save('Mock (L+R)', `L ${lb.toFixed(1)} · R ${rb.toFixed(1)} · ${ov.toFixed(1)}`);
      banner(body, `Listening ${lb.toFixed(1)}, Reading ${rb.toFixed(1)} — umumiy taxminiy band ${ov.toFixed(1)}`);
    }, 'Mock testni yakunlash');
    const stop = Z.timer($('#mclk', body), 40 * 60, () => form.requestSubmit());
  }

  function vocab() {
    const keys = Object.keys(VB);
    const body = Z.modal('Vocabulary bank', `<div class="tabs" role="tablist">${keys.map((k) => `<button data-tab="${k}">${k}</button>`).join('')}</div>${keys.map((k) => `<div data-panel="${k}" class="stack"><div class="vocab">${vb(k).map((x) => `<div class="vw">${Z.sayBtn(x.e)}<div><b>${esc(x.e)}</b><span>${esc(x.d)}</span></div></div>`).join('')}</div><button class="btn btn-ielts" type="button" data-vq="${k}" style="align-self:flex-start">${k} bo‘yicha mashq</button><div data-vqbox="${k}"></div></div>`).join('')}`, true);
    Z.tabs(body);
    $$('[data-vq]', body).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.vq, list = vb(k), all = list.map((x) => x.e), box = $(`[data-vqbox="${k}"]`, body);
      b.hidden = true; box.innerHTML = '';
      Z.quiz(box, Z.shuffle(list).map((x) => { const o = Z.shuffle([x.e, ...Z.shuffle(all.filter((y) => y !== x.e)).slice(0, 3)]); return { q: x.d, o, a: o.indexOf(x.e) }; }), (ok, n) => save(`Vocabulary: ${k}`, `${ok}/${n}`));
    }));
  }

  document.addEventListener('click', (e) => {
    const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; Z.pref('ieltsMode', mode); render(); return; }
    const b = e.target.closest('[data-band]'); if (b) { band = b.dataset.band; Z.pref('ieltsBand', band); render(); return; }
    const s = e.target.closest('[data-skill]'); if (s) skill(s.dataset.skill);
  });
  $('#mock').addEventListener('click', mock);
  $('#vocab').addEventListener('click', vocab);
  render();
})();

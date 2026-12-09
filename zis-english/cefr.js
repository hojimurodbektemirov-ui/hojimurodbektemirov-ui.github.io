/* CEFR bo'limi (login + admin bergan CEFR ruxsati kerak) */
(() => {
  const { $, esc } = Z;
  if (!Z.guard('cefr')) return;
  const w = (s) => s.split(',').map((p) => { const [e, t] = p.split(':'); return { e, t }; });
  const L = [
    { code: 'A1', name: 'Beginner', can: 'Oddiy ibora va savollarni tushunadi, o‘zini tanishtira oladi, kundalik eng oddiy mavzularda gaplasha oladi.', hours: '≈ 90–100 soat', ielts: 'IELTS ≈ 2.0–2.5',
      grammar: ['to be (am / is / are)', 'Present Simple', 'There is / There are', 'can / can’t'],
      quiz: [{ q: 'She ___ a student.', o: ['am', 'is', 'are', 'be'], a: 1 }, { q: 'I ___ two brothers.', o: ['has', 'have', 'am', 'is'], a: 1 }, { q: 'There ___ three apples on the table.', o: ['is', 'are', 'be', 'am'], a: 1 }, { q: 'He ___ swim very well.', o: ['can', 'cans', 'is', 'does'], a: 0 }],
      words: w('family:oila,house:uy,breakfast:nonushta,friend:do‘st,morning:ertalab,city:shahar,teacher:o‘qituvchi,weekend:dam olish kunlari'),
      text: 'My name is Aziz. I am eleven years old and I live in Andijan with my parents and my sister. Every morning I get up at seven o’clock. I have breakfast and go to school by bus. My favourite subject is English. After school I play football with my friends.',
      rq: [{ q: 'How old is Aziz?', o: ['10', '11', '12', '7'], a: 1 }, { q: 'How does he go to school?', o: ['On foot', 'By car', 'By bus', 'By bike'], a: 2 }, { q: 'What is his favourite subject?', o: ['Maths', 'English', 'Music', 'Sport'], a: 1 }],
      dict: ['I live in a big city.', 'My sister likes music.'],
      write: ['Oilangiz haqida 40–50 so‘z yozing.', 40], speak: 'Talk about your daily routine for one minute.' },
    { code: 'A2', name: 'Elementary', can: 'Oila, xarid, ish kabi tanish mavzularda qisqa gaplar tuzadi, oddiy ma’lumot almasha oladi.', hours: '≈ 180–200 soat', ielts: 'IELTS ≈ 3.0–3.5',
      grammar: ['Past Simple', 'Comparatives va superlatives', 'be going to', 'Countable / uncountable (much, many)'],
      quiz: [{ q: 'Yesterday we ___ to the cinema.', o: ['go', 'went', 'gone', 'going'], a: 1 }, { q: 'This book is ___ than that one.', o: ['interesting', 'more interesting', 'most interesting', 'interestinger'], a: 1 }, { q: 'How ___ milk do you need?', o: ['many', 'much', 'few', 'lot'], a: 1 }, { q: 'I ___ visit my grandmother next week.', o: ['am going to', 'going', 'will to', 'am go'], a: 0 }],
      words: w('holiday:ta’til,journey:safar,cheap:arzon,borrow:qarzga olmoq,neighbour:qo‘shni,weather:ob-havo,healthy:sog‘lom,invite:taklif qilmoq'),
      text: 'Last summer Malika went to Samarkand with her class. They travelled by train, and the journey took about four hours. On the first day they visited the Registan, which was more beautiful than she expected. In the evening they had dinner in a small café near the hotel. Malika says it was the best trip of her life.',
      rq: [{ q: 'How did they travel?', o: ['By bus', 'By plane', 'By train', 'By car'], a: 2 }, { q: 'What did they visit on the first day?', o: ['A museum', 'The Registan', 'A market', 'A park'], a: 1 }, { q: 'How did Malika feel about the trip?', o: ['Bored', 'Tired', 'It was her best trip', 'Angry'], a: 2 }],
      dict: ['We went to the museum last Sunday.', 'This street is busier than mine.'],
      write: ['Oxirgi ta’tilingiz haqida 60–80 so‘z yozing.', 60], speak: 'Describe your favourite place in your town.' },
    { code: 'B1', name: 'Intermediate', can: 'Tanish mavzulardagi asosiy fikrni tushunadi, sayohatda o‘zini erkin tutadi, fikrini sodda matnda yozadi.', hours: '≈ 350–400 soat', ielts: 'IELTS ≈ 4.0–5.0',
      grammar: ['Present Perfect va Past Simple', '1 va 2-tur shart gaplar', 'Passive (present / past)', 'Relative clauses (who, which, that)'],
      quiz: [{ q: 'I have lived here ___ 2019.', o: ['for', 'since', 'from', 'during'], a: 1 }, { q: 'If it rains, we ___ at home.', o: ['stay', 'will stay', 'would stay', 'stayed'], a: 1 }, { q: 'The bridge ___ in 1990.', o: ['built', 'was built', 'is build', 'has build'], a: 1 }, { q: 'The woman ___ lives next door is a doctor.', o: ['which', 'who', 'whose', 'what'], a: 1 }],
      words: w('achieve:erishmoq,advice:maslahat,environment:atrof-muhit,opportunity:imkoniyat,improve:yaxshilamoq,decision:qaror,crowded:gavjum,rely on:tayanmoq'),
      text: 'More and more young people in Uzbekistan are learning to code. Online courses have made it possible to study programming without leaving home, and many students say they prefer to learn at their own pace. However, teachers warn that self-study requires discipline: without a clear plan, it is easy to give up after a few weeks. Experts recommend setting small weekly goals and joining a community of learners.',
      rq: [{ q: 'Why do many students like online courses?', o: ['They are always free', 'They can learn at their own pace', 'The teachers are better', 'They last a few weeks'], a: 1 }, { q: 'What do teachers warn about?', o: ['High costs', 'The need for discipline', 'Slow computers', 'Bad communities'], a: 1 }, { q: 'What do experts recommend?', o: ['Studying alone', 'Small weekly goals', 'Giving up', 'Learning only at weekends'], a: 1 }],
      dict: ['I have never been abroad before.', 'If I had more time, I would learn Spanish.'],
      write: ['Do‘stingizga kitob yoki film tavsiya qilib, 100–120 so‘zli email yozing.', 100], speak: 'Talk about a skill you would like to learn and explain why.' },
    { code: 'B2', name: 'Upper-Intermediate', can: 'Murakkab matnlarning asosiy g‘oyasini tushunadi, ona tili egalari bilan ravon muloqot qiladi, batafsil matn yozadi.', hours: '≈ 500–600 soat', ielts: 'IELTS ≈ 5.5–6.5',
      grammar: ['3-tur shart gaplar va wish', 'Reported speech', 'Modals of deduction (must / can’t / might)', 'Passive with reporting verbs'],
      quiz: [{ q: 'If I had studied harder, I ___ the exam.', o: ['would pass', 'would have passed', 'will pass', 'passed'], a: 1 }, { q: 'She told me she ___ tired.', o: ['is', 'was', 'has', 'be'], a: 1 }, { q: 'The lights are off. They ___ be at home.', o: ['must', 'can’t', 'should', 'have to'], a: 1 }, { q: 'He is said ___ very rich.', o: ['being', 'to be', 'be', 'that he is'], a: 1 }],
      words: w('significant:muhim,controversial:bahsli,consequence:oqibat,sustainable:barqaror,reluctant:istamaydigan,approach:yondashuv,evidence:dalil,widespread:keng tarqalgan'),
      text: 'Remote work was once seen as a privilege reserved for a few technology companies. Since 2020, however, it has become widespread across many industries. Supporters argue that it saves commuting time and allows employees to balance work and family life. Critics, on the other hand, point out that it can weaken team culture and make it harder for junior staff to learn from experienced colleagues. Many companies have therefore adopted a hybrid model.',
      rq: [{ q: 'Before 2020, remote work was…', o: ['common everywhere', 'limited to a few companies', 'banned', 'unknown'], a: 1 }, { q: 'Critics believe remote work…', o: ['saves time', 'can weaken team culture', 'raises salaries', 'is cheaper'], a: 1 }, { q: 'What have many companies chosen?', o: ['Office only', 'Remote only', 'A hybrid model', 'Closing offices'], a: 2 }],
      dict: ['The results were more significant than we had expected.', 'Had I known about the meeting, I would have come.'],
      write: ['“Maktabda uy vazifasini bekor qilish kerakmi?” mavzusida 180–200 so‘zli insho yozing.', 180], speak: 'Discuss the advantages and disadvantages of social media for teenagers.' },
    { code: 'C1', name: 'Advanced', can: 'Uzun va murakkab matnlarni, yashirin ma’nolarni tushunadi; o‘qish va ishda tilni erkin va aniq ishlatadi.', hours: '≈ 700–800 soat', ielts: 'IELTS ≈ 7.0–8.0',
      grammar: ['Inversion (Not only…, Rarely…)', 'Cleft sentences (It was… who…)', 'Causative (have / get something done)', 'Mixed conditionals'],
      quiz: [{ q: 'Not only ___ late, but he also forgot the tickets.', o: ['he was', 'was he', 'he is', 'did he'], a: 1 }, { q: 'It was Sardor ___ solved the problem.', o: ['which', 'who', 'whom', 'whose'], a: 1 }, { q: 'I ___ my car repaired yesterday.', o: ['had', 'made', 'did', 'let'], a: 0 }, { q: 'If she hadn’t missed the flight, she ___ here now.', o: ['will be', 'would be', 'would have been', 'is'], a: 1 }],
      words: w('ambiguous:ikki ma’noli,comprehensive:har tomonlama,undermine:zaiflashtirmoq,profound:chuqur,inevitable:muqarrar,scrutiny:sinchkov tekshiruv,alleviate:yengillashtirmoq,prevalent:keng yoyilgan'),
      text: 'Few inventions have reshaped human behaviour as profoundly as the smartphone. Rarely do we consider how much of our attention it now commands: studies suggest that the average user checks their device more than ninety times a day. While the convenience is undeniable, researchers have raised concerns about its impact on concentration and sleep quality. Some psychologists argue that the problem lies not in the technology itself but in app designs deliberately engineered to capture attention.',
      rq: [{ q: 'How often does the average user check their phone?', o: ['10 times a day', 'More than 90 times a day', 'Once an hour', '9 times a day'], a: 1 }, { q: 'Researchers are concerned about…', o: ['battery life', 'concentration and sleep', 'prices', 'screen size'], a: 1 }, { q: 'Some psychologists mainly blame…', o: ['users', 'app design', 'phone hardware', 'schools'], a: 1 }],
      dict: ['Rarely have I seen such a comprehensive report.', 'The decision was met with considerable scrutiny.'],
      write: ['Shahringizda tirbandlikni kamaytirish bo‘yicha 220–250 so‘zli hisobot (report) yozing.', 220], speak: 'To what extent should governments control the internet?' },
    { code: 'C2', name: 'Proficiency', can: 'Eshitgan va o‘qiganini deyarli to‘liq tushunadi, nozik ma’no farqlarini ham aniq ifodalaydi.', hours: '≈ 1000–1200 soat', ielts: 'IELTS ≈ 8.5–9.0',
      grammar: ['Hedging va nozik modallik', 'Nominalisation', 'Murakkab bog‘lovchilar va diskurs belgilari', 'Idiomalar va turg‘un iboralar'],
      quiz: [{ q: 'The proposal, ___ merits notwithstanding, was rejected.', o: ['its', 'it’s', 'their', 'whose'], a: 0 }, { q: 'Little ___ that the decision would change everything.', o: ['they knew', 'did they know', 'they did know', 'knew they'], a: 1 }, { q: 'The minister’s remarks ___ a heated debate.', o: ['sparked', 'sparkled', 'spoke', 'spelled'], a: 0 }, { q: 'His argument doesn’t hold ___.', o: ['water', 'air', 'fire', 'ground'], a: 0 }],
      words: w('ubiquitous:hamma joyda uchraydigan,idiosyncratic:o‘ziga xos,juxtapose:yonma-yon qo‘ymoq,ostensibly:go‘yoki,paradigm:namuna (paradigma),meticulous:o‘ta sinchkov,ephemeral:o‘tkinchi,exacerbate:yomonlashtirmoq'),
      text: 'The notion that language shapes thought has enjoyed a curious afterlife. Dismissed for decades as an overstatement, it has been cautiously rehabilitated by experimental work showing that speakers of different languages may attend to colour, space or time in subtly different ways. Yet the effects, though measurable, are modest; ostensibly dramatic claims tend to dissolve under scrutiny. The emerging consensus is less a revolution than a refinement: language nudges, rather than dictates, cognition.',
      rq: [{ q: 'For decades the idea was…', o: ['widely accepted', 'dismissed as an overstatement', 'never discussed', 'proved true'], a: 1 }, { q: 'The measured effects are…', o: ['dramatic', 'modest', 'absent', 'dangerous'], a: 1 }, { q: 'According to the consensus, language ___ thought.', o: ['dictates', 'nudges', 'has no effect on', 'replaces'], a: 1 }],
      dict: ['Her meticulous research exposed an ostensibly minor flaw.', 'The effects, though measurable, are remarkably modest.'],
      write: ['Kitob, qaror yoki texnologiya haqida 250–300 so‘zli tanqidiy taqriz yozing.', 250], speak: 'Is it ever justified to sacrifice individual privacy for collective security?' }
  ];
  const PLACE = [
    { q: 'Hello, my name ___ Anna.', o: ['is', 'am', 'are', 'be'], a: 0 }, { q: 'They ___ from Tashkent.', o: ['is', 'are', 'am', 'be'], a: 1 },
    { q: 'I usually ___ to school at 8.', o: ['go', 'goes', 'going', 'gone'], a: 0 }, { q: 'There aren’t ___ eggs in the fridge.', o: ['some', 'any', 'much', 'a'], a: 1 },
    { q: 'She ___ TV when I called her.', o: ['watched', 'was watching', 'is watching', 'watches'], a: 1 }, { q: 'This is the ___ film I have ever seen.', o: ['better', 'best', 'good', 'most good'], a: 1 },
    { q: 'I’ve known him ___ ten years.', o: ['since', 'for', 'during', 'from'], a: 1 }, { q: 'If I won the lottery, I ___ a house.', o: ['buy', 'will buy', 'would buy', 'bought'], a: 2 },
    { q: 'The letter ___ yesterday.', o: ['was sent', 'sent', 'has sent', 'is sending'], a: 0 }, { q: 'He asked me where I ___.', o: ['live', 'lived', 'do live', 'living'], a: 1 },
    { q: 'You ___ have told me earlier!', o: ['should', 'must', 'can', 'will'], a: 0 }, { q: 'By next June, she ___ her degree.', o: ['finishes', 'will have finished', 'has finished', 'finished'], a: 1 },
    { q: 'Hardly ___ the house when it started to rain.', o: ['I had left', 'had I left', 'I left', 'did I leave'], a: 1 }, { q: 'The new policy has been ___ criticised by experts.', o: ['widely', 'wide', 'widen', 'width'], a: 0 },
    { q: 'Her explanation was so ___ that nobody could follow it.', o: ['convoluted', 'concise', 'lucid', 'coherent'], a: 0 }
  ];
  const placeLevel = (n) => (n <= 3 ? 'A1' : n <= 6 ? 'A2' : n <= 9 ? 'B1' : n <= 11 ? 'B2' : n <= 13 ? 'C1' : 'C2');
  const mockLevel = (r) => (r >= 0.85 ? 'C1' : r >= 0.65 ? 'B2' : r >= 0.45 ? 'B1' : r >= 0.25 ? 'A2' : 'A1');
  let picked = Z.pref('cefrLevel') || 'B1';

  function render() {
    $('#levels').innerHTML = L.map((l, i) => `<button class="lv" type="button" data-lv="${l.code}" aria-pressed="${l.code === picked}"><i style="height:${8 + i * 6}px;opacity:${0.35 + i * 0.13}"></i><b>${l.code}</b><span>${l.name}</span></button>`).join('');
    const c = L.find((l) => l.code === picked);
    $('#cur-code').textContent = c.code; $('#cur-name').textContent = c.name; $('#cur-can').textContent = c.can;
    $('#cur-hours').textContent = c.hours + ' (taxminiy)'; $('#cur-ielts').textContent = c.ielts;
    $('#cur-grammar').innerHTML = c.grammar.map((g) => `<li>${esc(g)}</li>`).join('');
    const M = [['Gr', 'Grammatika', 'Qoidalar va 4 ta savol'], ['Vo', 'Lug‘at', '8 ta daraja so‘zi'], ['Re', 'Reading', 'Matn va 3 ta savol'], ['Li', 'Listening', 'Diktant: eshiting va yozing'], ['Wr', 'Writing', 'Topshiriq va so‘z sanagich'], ['Sp', 'Speaking', 'Mavzu, taymer, ovoz yozish']];
    $('#mods').innerHTML = M.map(([k, t, d], i) => `<button class="mod" type="button" data-mod="${i}"><span class="mod-k">${k}</span><span><b>${t}</b><small>${d}</small></span></button>`).join('');
    const last = (Z.me().results || []).find((r) => r.section === 'CEFR' && r.title === 'Daraja testi');
    $('#last-level').textContent = last ? `Oxirgi natija: ${last.score}. Testni qayta topshirish mumkin.` : '15 ta savol, taxminan 10 daqiqa.';
    Z.resultsTable($('#results'), 'CEFR');
  }
  const save = (title, score) => { Z.addResult('CEFR', title, score); render(); };

  function module(i) {
    const c = L.find((l) => l.code === picked);
    const t = ['Grammatika', 'Lug‘at', 'Reading', 'Listening', 'Writing', 'Speaking'][i];
    const body = Z.modal(`${c.code} · ${t}`, '', true);
    if (i === 0) {
      body.innerHTML = `<ul style="margin:0;padding-left:20px">${c.grammar.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>`;
      Z.quiz(body, c.quiz, (ok, n) => save(`${c.code} grammatika`, `${ok}/${n}`));
    } else if (i === 1) {
      body.innerHTML = `<div class="vocab">${c.words.map((x) => `<div class="vw">${Z.sayBtn(x.e)}<div><b>${esc(x.e)}</b><span>${esc(x.t)}</span></div></div>`).join('')}</div><h4>Tekshiruv</h4>`;
      const tr = c.words.map((x) => x.t);
      Z.quiz(body, Z.shuffle(c.words).slice(0, 5).map((x) => { const o = Z.shuffle([x.t, ...Z.shuffle(tr.filter((y) => y !== x.t)).slice(0, 3)]); return { q: `“${x.e}” so‘zining tarjimasi`, o, a: o.indexOf(x.t) }; }), (ok, n) => save(`${c.code} lug‘at`, `${ok}/${n}`));
    } else if (i === 2) {
      body.innerHTML = `<div class="passage"><p>${esc(c.text)}</p></div>`;
      Z.quiz(body, c.rq, (ok, n) => save(`${c.code} reading`, `${ok}/${n}`));
    } else if (i === 3) {
      body.innerHTML = '<p class="muted">Har bir gapni eshiting (kerak bo‘lsa qayta eshiting) va aynan yozing. Tinish belgilari hisobga olinmaydi.</p>';
      Z.quiz(body, c.dict.map((s, j) => ({ q: `${j + 1}-gapni eshiting va yozing`, say: s, a: [s] })), (ok, n) => save(`${c.code} diktant`, `${ok}/${n}`));
    } else if (i === 4) {
      const key = 'cefrDraft' + c.code;
      body.innerHTML = `<p style="font-weight:600">${esc(c.write[0])}</p><textarea class="field" id="wr" aria-label="Matningiz">${esc(Z.pref(key) || '')}</textarea>
        <div class="row"><span class="chip" id="wc"></span><span class="spacer"></span><button class="btn btn-ghost" type="button" id="wr-save">Qoralamani saqlash</button><button class="btn btn-cefr" type="button" id="wr-done">Yakunlash</button></div>`;
      const ta = $('#wr', body), wc = $('#wc', body);
      const upd = () => { const n = Z.words(ta.value); wc.textContent = `${n} so‘z · kamida ${c.write[1]}`; wc.className = 'chip' + (n >= c.write[1] ? ' chip-ok' : ''); };
      ta.addEventListener('input', upd); upd();
      $('#wr-save', body).addEventListener('click', () => { Z.pref(key, ta.value); Z.toast('Qoralama saqlandi'); });
      $('#wr-done', body).addEventListener('click', () => {
        const n = Z.words(ta.value);
        if (n < c.write[1]) { Z.toast(`Yana ${c.write[1] - n} ta so‘z yozing`); return; }
        Z.pref(key, ta.value); save(`${c.code} writing`, `${n} so‘z`); Z.toast('Matn saqlandi va natijalarga qo‘shildi');
      });
    } else {
      body.innerHTML = `<div class="cue"><div class="row"><b style="flex:1">${esc(c.speak)}</b>${Z.sayBtn(c.speak, 'Savolni eshitish')}</div></div>
        <div class="row"><span class="clock" id="clk">01:00</span><button class="btn btn-cefr" type="button" id="go">1 daqiqa gapirishni boshlash</button></div><div id="rec"></div>`;
      $('#go', body).addEventListener('click', (e) => { e.target.disabled = true; Z.timer($('#clk', body), 60, () => { Z.toast('Vaqt tugadi'); save(`${c.code} speaking`, '1 daqiqa'); }); });
      Z.recorder($('#rec', body));
    }
  }

  function placement() {
    const body = Z.modal('CEFR daraja testi', '<p class="muted">Savollar osondan qiyinga qarab boradi. Bilmagan savolni o‘tkazib yuboring.</p>', true);
    Z.quiz(body, PLACE, (ok) => {
      const lv = placeLevel(ok);
      save('Daraja testi', lv);
      picked = lv; Z.pref('cefrLevel', lv); render();
      const r = document.createElement('p'); r.className = 'result';
      r.textContent = `Sizning taxminiy darajangiz: ${lv}. Shu bosqich mashqlari sahifada ochildi.`;
      body.prepend(r);
    }, 'Natijani ko‘rish');
  }

  function mock() {
    const pool = Z.shuffle([...PLACE, ...L.flatMap((l) => l.quiz)]).slice(0, 20);
    const body = Z.modal('Multilevel mock test', '<div class="row"><span class="muted">Qolgan vaqt</span><span class="clock" id="mclk"></span></div>', true);
    const form = Z.quiz(body, pool, (ok, n) => {
      stop(); const lv = mockLevel(ok / n);
      save('Multilevel mock', `${lv} (${ok}/${n})`);
      const r = document.createElement('p'); r.className = 'result'; r.textContent = `Natija: ${ok}/${n} — taxminiy daraja ${lv}.`; body.prepend(r);
    }, 'Testni yakunlash');
    const stop = Z.timer($('#mclk', body), 25 * 60, () => form.requestSubmit());
  }

  document.addEventListener('click', (e) => {
    const lv = e.target.closest('[data-lv]');
    if (lv) { picked = lv.dataset.lv; Z.pref('cefrLevel', picked); render(); return; }
    const m = e.target.closest('[data-mod]');
    if (m) module(+m.dataset.mod);
  });
  $('#placement').addEventListener('click', placement);
  $('#mock').addEventListener('click', mock);
  render();
  if (location.hash === '#test') placement();
})();

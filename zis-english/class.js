/* English Class (ochiq): 1–11-sinf mavzulari, lug'at, tinglash, test */
(() => {
  const { $, esc } = Z;
  // har sinf: grammatika mavzusi + 4 ta mavzu (inglizcha nom | o'zbekcha nom | so'z:tarjima ...)
  const G = {
    1: ['This is… / It is…', ['Greetings|Salomlashish|hello:salom,goodbye:xayr,please:iltimos,thank you:rahmat,yes:ha,no:yo‘q', 'Colours|Ranglar|red:qizil,blue:ko‘k,green:yashil,yellow:sariq,black:qora,white:oq', 'Numbers|Sonlar|one:bir,two:ikki,three:uch,four:to‘rt,five:besh,ten:o‘n', 'Animals|Hayvonlar|cat:mushuk,dog:it,bird:qush,fish:baliq,horse:ot,cow:sigir']],
    2: ['I have got… / She has got…', ['My family|Mening oilam|mother:ona,father:ota,sister:opa-singil,brother:aka-uka,grandmother:buvi,baby:chaqaloq', 'Toys|O‘yinchoqlar|ball:to‘p,doll:qo‘g‘irchoq,car:mashina,kite:varrak,teddy bear:ayiqcha,blocks:kubiklar', 'My body|Tana a’zolari|head:bosh,hand:qo‘l,eye:ko‘z,ear:quloq,nose:burun,leg:oyoq', 'Food|Ovqatlar|apple:olma,bread:non,milk:sut,water:suv,egg:tuxum,cake:tort']],
    3: ['There is / There are', ['School things|Maktab buyumlari|pen:ruchka,pencil:qalam,book:kitob,bag:sumka,ruler:chizg‘ich,desk:parta', 'Weather|Ob-havo|sunny:quyoshli,rainy:yomg‘irli,windy:shamolli,snowy:qorli,hot:issiq,cold:sovuq', 'Clothes|Kiyimlar|shirt:ko‘ylak,trousers:shim,shoes:poyabzal,hat:shapka,coat:palto,socks:paypoq', 'Days of the week|Hafta kunlari|Monday:dushanba,Tuesday:seshanba,Wednesday:chorshanba,Thursday:payshanba,Friday:juma,Sunday:yakshanba']],
    4: ['Present Simple', ['My house|Mening uyim|kitchen:oshxona,bedroom:yotoqxona,bathroom:hammom,garden:bog‘,window:deraza,door:eshik', 'Jobs|Kasblar|teacher:o‘qituvchi,doctor:shifokor,driver:haydovchi,cook:oshpaz,farmer:dehqon,pilot:uchuvchi', 'Sports|Sport|football:futbol,swimming:suzish,running:yugurish,chess:shaxmat,wrestling:kurash,boxing:boks', 'Time|Vaqt|morning:ertalab,afternoon:tushdan keyin,evening:kechqurun,night:tun,today:bugun,tomorrow:ertaga']],
    5: ['Present Continuous', ['Daily routine|Kun tartibi|wake up:uyg‘onmoq,get dressed:kiyinmoq,have breakfast:nonushta qilmoq,go to school:maktabga bormoq,do homework:uy vazifasini bajarmoq,go to bed:uxlashga yotmoq', 'Hobbies|Qiziqishlar|drawing:rasm chizish,reading:kitob o‘qish,singing:qo‘shiq aytish,dancing:raqs tushish,cooking:ovqat pishirish,collecting:kolleksiya yig‘ish', 'Places in town|Shahardagi joylar|hospital:kasalxona,library:kutubxona,market:bozor,post office:pochta,museum:muzey,pharmacy:dorixona', 'Food and drink|Taom va ichimlik|soup:sho‘rva,rice:guruch,meat:go‘sht,vegetables:sabzavotlar,juice:sharbat,tea:choy']],
    6: ['Past Simple', ['Holidays|Bayram va ta’til|holiday:ta’til,celebrate:nishonlamoq,gift:sovg‘a,guest:mehmon,invitation:taklifnoma,decorate:bezatmoq', 'Shopping|Xarid|price:narx,cheap:arzon,expensive:qimmat,buy:sotib olmoq,sell:sotmoq,customer:xaridor', 'Health|Salomatlik|headache:bosh og‘rig‘i,medicine:dori,healthy:sog‘lom,ill:kasal,exercise:jismoniy mashq,dentist:tish shifokori', 'Nature|Tabiat|mountain:tog‘,river:daryo,forest:o‘rmon,desert:cho‘l,lake:ko‘l,field:dala']],
    7: ['Present Perfect', ['Travel|Sayohat|journey:safar,passport:pasport,luggage:yuk,ticket:chipta,airport:aeroport,abroad:chet elda', 'Technology|Texnologiya|device:qurilma,screen:ekran,keyboard:klaviatura,download:yuklab olmoq,password:parol,software:dasturiy ta’minot', 'Friendship|Do‘stlik|friendly:do‘stona,trust:ishonch,honest:halol,support:qo‘llab-quvvatlamoq,argue:bahslashmoq,forgive:kechirmoq', 'Environment|Atrof-muhit|pollution:ifloslanish,recycle:qayta ishlamoq,rubbish:chiqindi,protect:himoya qilmoq,energy:energiya,climate:iqlim']],
    8: ['Passive Voice', ['Media|Ommaviy axborot|newspaper:gazeta,news:yangiliklar,advertisement:reklama,audience:tomoshabinlar,journalist:jurnalist,broadcast:efirga uzatmoq', 'Science|Fan|experiment:tajriba,discover:kashf qilmoq,research:tadqiqot,laboratory:laboratoriya,scientist:olim,theory:nazariya', 'Culture|Madaniyat|tradition:an’ana,custom:urf-odat,heritage:meros,ceremony:marosim,craft:hunarmandchilik,generation:avlod', 'Careers|Kasb tanlash|career:martaba,salary:maosh,interview:ish suhbati,experience:ish tajribasi,skill:ko‘nikma,employer:ish beruvchi']],
    9: ['Conditionals (1 va 2-tur)', ['Education|Ta’lim|subject:fan,exam:imtihon,graduate:bitirmoq,knowledge:bilim,scholarship:stipendiya,achieve:erishmoq', 'Health and fitness|Sog‘lom turmush|diet:parhez,muscle:mushak,balanced:muvozanatli,injury:jarohat,recover:tuzalmoq,habit:odat', 'Inventions|Ixtirolar|invention:ixtiro,inventor:ixtirochi,wheel:g‘ildirak,electricity:elektr,engine:dvigatel,improve:yaxshilamoq', 'City life|Shahar hayoti|crowded:gavjum,traffic jam:tirbandlik,resident:aholi,suburb:shahar chekkasi,public transport:jamoat transporti,noise:shovqin']],
    10: ['Reported Speech', ['Global issues|Global muammolar|poverty:qashshoqlik,hunger:ochlik,disaster:ofat,refugee:qochoq,shortage:tanqislik,solution:yechim', 'The world of work|Mehnat olami|colleague:hamkasb,deadline:muddat,promotion:lavozim ko‘tarilishi,responsibility:mas’uliyat,retire:nafaqaga chiqmoq,part-time:yarim stavka', 'Art|San’at|painting:rasm asari,sculpture:haykal,exhibition:ko‘rgazma,gallery:galereya,artist:rassom,masterpiece:durdona asar', 'Communication|Muloqot|persuade:ishontirmoq,express:ifodalamoq,misunderstand:noto‘g‘ri tushunmoq,opinion:fikr,gesture:imo-ishora,fluent:ravon']],
    11: ['Mixed Conditionals va Inversion', ['University|Universitet|applicant:abituriyent,degree:diplom darajasi,lecture:ma’ruza,tuition:o‘qish to‘lovi,campus:kampus,faculty:fakultet', 'Future plans|Kelajak rejalari|ambition:intilish,goal:maqsad,opportunity:imkoniyat,independent:mustaqil,challenge:qiyinchilik,succeed:muvaffaqiyat qozonmoq', 'Society|Jamiyat|citizen:fuqaro,equality:tenglik,law:qonun,volunteer:ko‘ngilli,community:jamoa,rights:huquqlar', 'Economy|Iqtisodiyot|economy:iqtisodiyot,income:daromad,tax:soliq,investment:sarmoya,growth:o‘sish,unemployment:ishsizlik']]
  };
  const parse = (s) => { const [en, uz, w] = s.split('|'); return { en, uz, words: w.split(',').map((p) => { const [e, t] = p.split(':'); return { e, t }; }) }; };
  const KEY = 'zis.class';
  const progress = () => Z.store.get(KEY, {});
  let grade = +(location.hash.match(/^#g(\d+)$/) || [])[1] || Z.store.get('zis.grade', 5);
  if (!G[grade]) grade = 5;

  // sinf tugmalari
  document.querySelectorAll('[data-grades]').forEach((box) => {
    const [a, b] = box.dataset.grades.split('-').map(Number);
    for (let n = a; n <= b; n++) {
      const btn = document.createElement('button');
      btn.className = 'grade'; btn.type = 'button'; btn.textContent = n; btn.dataset.g = n;
      btn.setAttribute('aria-label', n + '-sinf');
      btn.addEventListener('click', () => { grade = n; history.replaceState(null, '', '#g' + n); render(); $('#g-title').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      box.append(btn);
    }
  });

  function render() {
    Z.store.set('zis.grade', grade);
    document.querySelectorAll('.grade').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.g === grade));
    const [gram, topics] = G[grade];
    $('#g-title').textContent = grade + '-sinf ingliz tili';
    $('#g-grammar').textContent = 'Grammatika mavzusi: ' + gram;
    const p = progress();
    $('#units').innerHTML = topics.map(parse).map((t, i) => {
      const best = p[grade + '-' + i];
      return `<article class="card unit">
        <div class="unit-top"><span class="unit-n">${i + 1}</span>${best != null ? `<span class="chip chip-ok">Eng yaxshi: ${best}/6</span>` : '<span class="chip">Boshlanmagan</span>'}</div>
        <div><h3>${esc(t.en)}</h3><p class="muted">${esc(t.uz)} · ${t.words.length} ta so‘z</p></div>
        <div class="bar" aria-hidden="true"><i style="width:${best != null ? Math.round(best / 6 * 100) : 0}%"></i></div>
        <button class="btn btn-ghost btn-sm" type="button" data-unit="${i}">Darsni ochish</button>
      </article>`;
    }).join('');
  }

  const opts4 = (right, pool) => Z.shuffle([right, ...Z.shuffle(pool.filter((x) => x !== right)).slice(0, 3)]);
  function lesson(i) {
    const t = parse(G[grade][1][i]);
    const allT = t.words.map((w) => w.t), allE = t.words.map((w) => w.e);
    const body = Z.modal(`${grade}-sinf · ${t.en}`, `<div class="tabs" role="tablist"><button data-tab="v">Lug‘at</button><button data-tab="l">Tinglash</button><button data-tab="t">Test</button></div>
      <div data-panel="v" class="stack"><p class="muted">So‘zni bosib, talaffuzini eshiting.</p><div class="vocab">${t.words.map((w) => `<div class="vw">${Z.sayBtn(w.e)}<div><b>${esc(w.e)}</b><span>${esc(w.t)}</span></div></div>`).join('')}</div></div>
      <div data-panel="l"><p class="muted" style="margin-bottom:12px">Tugmani bosing, so‘zni eshiting va to‘g‘ri yozilishini tanlang.</p></div>
      <div data-panel="t"><p class="muted" style="margin-bottom:12px">Har bir so‘zning tarjimasini tanlang.</p></div>`, true);
    Z.tabs(body);
    const save = (ok) => { const p = progress(), k = grade + '-' + i; p[k] = Math.max(p[k] || 0, ok); Z.store.set(KEY, p); render(); };
    Z.quiz(body.querySelector('[data-panel="l"]'), Z.shuffle(t.words).map((w) => { const o = opts4(w.e, allE); return { q: 'Qaysi so‘zni eshitdingiz?', say: w.e, o, a: o.indexOf(w.e) }; }));
    Z.quiz(body.querySelector('[data-panel="t"]'), Z.shuffle(t.words).map((w) => { const o = opts4(w.t, allT); return { q: `“${w.e}” so‘zining tarjimasi`, o, a: o.indexOf(w.t) }; }), (ok, n) => { save(ok); Z.log('result', 'English Class', `${grade}-sinf · ${t.en}`, `${ok}/${n}`); Z.toast(`Natija saqlandi: ${ok}/${n}`); });
  }

  function gradeTest() {
    const all = G[grade][1].map(parse).flatMap((t) => t.words);
    const allT = all.map((w) => w.t);
    const qs = Z.shuffle(all).slice(0, 10).map((w) => { const o = opts4(w.t, allT); return { q: `“${w.e}” so‘zining tarjimasi`, o, a: o.indexOf(w.t) }; });
    const body = Z.modal(grade + '-sinf testi', '<p class="muted">10 ta savol — sinfning barcha mavzularidan.</p>', true);
    Z.quiz(body, qs, (ok, n) => { Z.log('result', 'English Class', `${grade}-sinf testi`, `${ok}/${n}`); Z.toast(`Sinf testi: ${ok}/${n}`); });
  }

  document.addEventListener('click', (e) => { const u = e.target.closest('[data-unit]'); if (u) lesson(+u.dataset.unit); });
  $('#g-test').addEventListener('click', gradeTest);
  window.addEventListener('hashchange', () => { const m = location.hash.match(/^#g(\d+)$/); if (m && G[+m[1]]) { grade = +m[1]; render(); } });
  render();
})();

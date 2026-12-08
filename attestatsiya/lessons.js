window.L = {
s: { m: 30, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> istalgan sonni 2, 8, 10, 16 lik sistemalar orasida o'tkazasiz, ikkilikda qo'shasiz va testdagi "ayyor" savollarni 1 daqiqada yechasiz.</div>
<p class="lead">Qalam va daftar oling — misollarni men bilan birga yechib boring. Bu mavzu formulani yodlashni emas, bitta g'oyani tushunishni talab qiladi.</p>

<h3>1-qadam. Biz bilgan o'nlik sistema qanday ishlaydi</h3>
<p><b>352</b> sonini pul deb tasavvur qiling:</p>
<pre>352 so'm = 3 ta 100 so'mlik + 5 ta 10 so'mlik + 2 ta 1 so'mlik
         =      300          +       50         +      2</pre>
<p>Har bir raqamning <b>o'rni</b> uning qancha "turishini" belgilaydi. O'ngdan chapga yurgan sari o'rin og'irligi <b>10 baravar</b> oshadi: 1, 10, 100, 1000…</p>
<div class="key"><b>Butun sir shu:</b> boshqa sistemalarda ham xuddi shunday, faqat og'irlik 10 emas, <b>2, 8 yoki 16 baravar</b> oshadi.</div>

<h3>2-qadam. Ikkilik sistema — "tangalar" o'yini</h3>
<p>Ikkilik sistemada faqat <b>0 va 1</b> bor. O'rin og'irligi har safar <b>2 baravar</b> oshadi:</p>
<pre>... 128   64   32   16   8   4   2   1</pre>
<p>Tasavvur qiling: sizda 1, 2, 4, 8, 16, 32… so'mlik <b>tangalar</b> bor va har biridan <b>ko'pi bilan bittasini</b> olish mumkin. <b>1</b> — tanga olindi, <b>0</b> — olinmadi.</p>
<div class="key"><b>Yod oling:</b> 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — har biri oldingisidan 2 baravar katta. Bu mavzudagi deyarli har bir masala shunga tayanadi.</div>

<h3>3-qadam. Ikkilikdan o'nlikka</h3>
<p><b>Usul:</b> har bir raqam ustiga og'irligini yozasiz va <b>1 turgan joylardagi</b> og'irliklarni qo'shasiz.</p>
<div class="ex"><b>1-misol:</b> 1101₂ = ?
<pre>og'irlik:  8   4   2   1
raqam:     1   1   0   1
           8 + 4     + 1  = 13</pre></div>
<div class="ex"><b>2-misol:</b> 101101₂ = ?
<pre>og'irlik:  32  16   8   4   2   1
raqam:      1   0   1   1   0   1
           32     + 8 + 4     + 1  = 45</pre></div>
<div class="trap"><b>Diqqat:</b> og'irliklarni har doim <b>o'ngdan</b> 1 dan boshlab yozing.</div>

<h3>4-qadam. O'nlikdan ikkilikka</h3>
<p><b>A usul — "tangalar" usuli (eng oson).</b> 45 ni o'tkazamiz. Eng katta sig'adigan tangadan boshlaymiz:</p>
<table><tr><th>Tanga</th><th>Sig'adimi?</th><th>Qoldi</th><th>Raqam</th></tr>
<tr><td>32</td><td>45 ≥ 32 — ha</td><td>13</td><td><b>1</b></td></tr><tr><td>16</td><td>13 &lt; 16 — yo'q</td><td>13</td><td><b>0</b></td></tr>
<tr><td>8</td><td>ha</td><td>5</td><td><b>1</b></td></tr><tr><td>4</td><td>ha</td><td>1</td><td><b>1</b></td></tr><tr><td>2</td><td>yo'q</td><td>1</td><td><b>0</b></td></tr><tr><td>1</td><td>ha</td><td>0</td><td><b>1</b></td></tr></table>
<p>Raqamlarni yuqoridan pastga o'qiymiz: <b>45 = 101101₂</b>.</p>
<p><b>B usul — 2 ga bo'lish (darslikdagi usul).</b> Qoldiqlarni <b>pastdan yuqoriga</b> o'qiysiz:</p>
<pre>13 : 2 = 6   qoldiq 1   ↑
 6 : 2 = 3   qoldiq 0   ↑
 3 : 2 = 1   qoldiq 1   ↑
 1 : 2 = 0   qoldiq 1   ↑   →  1101</pre>
<div class="key"><b>O'zingizni tekshiring:</b> javobni 3-qadam bilan o'nlikka qaytaring. 1101 = 8 + 4 + 1 = 13 — to'g'ri.</div>

<h3>5-qadam. Sakkizlik (8) va o'n oltilik (16)</h3>
<table><tr><th>Sistema</th><th>Raqamlar</th><th>Og'irliklar (o'ngdan)</th></tr>
<tr><td>8-lik</td><td>0–7</td><td>1, 8, 64, 512</td></tr><tr><td>16-lik</td><td>0–9 va <b>A=10, B=11, C=12, D=13, E=14, F=15</b></td><td>1, 16, 256, 4096</td></tr></table>
<div class="ex">157₈ = 1·64 + 5·8 + 7 = <b>111</b><br>2F₁₆ = 2·16 + 15 = <b>47</b><br>1A3₁₆ = 1·256 + 10·16 + 3 = <b>419</b></div>
<div class="ex"><b>O'nlikdan 16-likka:</b> 175 = ?
<pre>175 : 16 = 10   qoldiq 15 → F   ↑
 10 : 16 = 0    qoldiq 10 → A   ↑   →  AF</pre>
Tekshirish: 10·16 + 15 = 175.</div>

<h3>6-qadam. Eng tez yo'l: 2 ↔ 8 ↔ 16</h3>
<p>Testda ko'p chiqadi va eng tez yechiladi. Har bir 8-lik raqam = <b>3 bit</b>, har bir 16-lik raqam = <b>4 bit</b>.</p>
<pre>0=000  1=001  2=010  3=011  4=100  5=101  6=110  7=111</pre>
<div class="ex"><b>2 → 8:</b> 1011101₂ — o'ngdan 3 tadan ajratamiz: 1 | 011 | 101 → 001 | 011 | 101 → <b>135₈</b></div>
<div class="ex"><b>2 → 16:</b> 11010110₂ — o'ngdan 4 tadan: 1101 | 0110 → (8+4+1) | (4+2) → 13 | 6 → <b>D6₁₆</b></div>
<div class="ex"><b>Teskari:</b> 745₈ → 111 100 101 → <b>111100101₂</b>; &nbsp; 3E₁₆ → 0011 1110 → <b>111110₂</b> (boshidagi nollar tashlanadi)</div>
<p>8-likdan 16-likka kerakmi? <b>Avval ikkilikka</b>, keyin kerakli sistemaga.</p>

<h3>7-qadam. Ikkilikda qo'shish</h3>
<pre>0 + 0 = 0       0 + 1 = 1
1 + 1 = 10      1 + 1 + 1 = 11

   1011
 +  110
 ------
  10001</pre>
<div class="key"><b>Oson tekshiruv:</b> o'nlikda hisoblang: 11 + 6 = 17, 10001₂ = 16 + 1 = 17. Testda shunday qilsangiz, adashmaysiz.</div>

<h3>8-qadam. Testdagi "ayyor" savollar</h3>
<p><b>a) "Nechta 1 bor?"</b> 2ⁿ → bitta 1; 2ⁿ − 1 → n ta 1; 4ⁿ = 2²ⁿ, 8ⁿ = 2³ⁿ.</p>
<div class="ex">2²⁰ + 2⁵ − 1 → 2²⁰ (bitta 1) + 11111 (beshta 1) = <b>6 ta</b>.</div>
<p><b>b) "Qaysi asosda 21ₓ = 13?"</b> 2·x + 1 = 13 → <b>x = 6</b>. Asos raqamlardan katta bo'lishi shart.</p>
<p><b>c) "Qaysi son eng katta?"</b> Hammasini o'nlikka o'tkazib solishtiring.</p>
<p><b>d) Manfiy son (qo'shimcha kod):</b> musbatini 8 bitda yozing → bitlarni teskari qiling → 1 qo'shing. −5: 00000101 → 11111010 → <b>11111011</b>.</p>

<details class="chk"><summary>O'zingizni sinab ko'ring — 9 ta mashq</summary>
<ol><li>10011₂ = ?₁₀</li><li>26₁₀ = ?₂</li><li>7A₁₆ = ?₁₀</li><li>200₁₀ = ?₁₆</li><li>254₈ = ?₂</li><li>111011₂ = ?₈</li><li>1101₂ + 111₂ = ?₂</li><li>2⁸ − 1 da nechta 1 bor?</li><li>31ₓ = 16 bo'lsa, x = ?</li></ol>
<details class="ans"><summary>Javoblar (avval o'zingiz yeching!)</summary>
<ol><li><b>19</b> (16 + 2 + 1)</li><li><b>11010</b> (16 + 8 + 2)</li><li><b>122</b> (7·16 + 10)</li><li><b>C8</b> (200 = 12·16 + 8)</li><li><b>10101100</b> (010 101 100)</li><li><b>73₈</b> (111 | 011)</li><li><b>10100</b> (13 + 7 = 20)</li><li><b>8 ta</b></li><li><b>5</b> (3x + 1 = 16)</li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>Istalgan sistemadan o'nlikka: og'irlik × raqam, keyin qo'shish.</li><li>O'nlikdan ikkilikka: tangalar usuli (32, 16, 8, 4, 2, 1 ni ayirish).</li><li>2 ↔ 8: 3 tadan, 2 ↔ 16: 4 tadan — doim o'ngdan.</li><li>Javobni orqaga o'tkazib tekshiring.</li><li>2 ning darajalari 1024 gacha va A=10 … F=15.</li></ol></div>` },

i: { m: 20, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> o'lchov birliklarini bir zumda o'tkazasiz, matn, rasm, ovoz hajmini va fayl uzatish vaqtini hisoblaysiz.</div>
<h3>1-qadam. Bit — bitta "ha yoki yo'q" savol</h3>
<p>"Sonni top" o'yinini o'ynaymiz: men 1 dan 8 gacha son o'yladim. Faqat "ha / yo'q" savollari bilan topasiz:</p>
<pre>"5 dan kattami?"  → yo'q   (1–4 qoldi)
"2 dan kattami?"  → ha     (3–4 qoldi)
"3 mi?"           → yo'q   →  4!</pre>
<p>8 ta variantdan birini topish uchun <b>3 ta savol</b> kerak bo'ldi. Har bir savol = <b>1 bit</b>. Mana Hartli formulasi:</p>
<div class="key"><b>N = 2ⁱ</b> — N ta teng ehtimolli variantdan birini bilish uchun <b>i bit</b> kerak. 8 = 2³ → 3 bit; 32 = 2⁵ → 5 bit; 256 = 2⁸ → 8 bit.</div>
<p>N 2 ning darajasi bo'lmasa — <b>kattaroq</b> darajani oling: 100 ta variant → 128 = 2⁷ → <b>7 bit</b>.</p>

<h3>2-qadam. O'lchov birliklari — "narvon"</h3>
<pre>Tbayt
  ↕ ×1024
Gbayt
  ↕ ×1024
Mbayt
  ↕ ×1024
Kbayt
  ↕ ×1024
bayt
  ↕ ×8
bit</pre>
<p>Narvondan <b>pastga</b> tushsangiz — <b>ko'paytirasiz</b>, <b>yuqoriga</b> chiqsangiz — <b>bo'lasiz</b>.</p>
<div class="ex">3 Kbayt → bit: pastga 2 pog'ona: 3 · 1024 · 8 = <b>24 576 bit</b><br>16 384 bit → Kbayt: yuqoriga: 16 384 : 8 = 2048 bayt : 1024 = <b>2 Kbayt</b></div>
<div class="trap"><b>Tuzoq:</b> informatikada 1 Kbayt = <b>1024</b> bayt (1000 emas!). "Ali: 1 bayt = 1024 bit" — noto'g'ri, 1 bayt = 8 bit.</div>

<h3>3-qadam. Hajm masalalari — bitta retsept</h3>
<p>Hamma masala bir xil: <b>(1) bitta element necha bit? (2) nechta element bor? (3) ko'paytirib, birlikka o'tkazing.</b></p>
<table><tr><th>Nima</th><th>Bitta element</th><th>Formula</th></tr>
<tr><td>Matn</td><td>1 belgi = i bit (N = 2ⁱ)</td><td><b>I = K · i</b></td></tr>
<tr><td>Rasm</td><td>1 piksel = i bit (ranglar N = 2ⁱ)</td><td><b>V = kenglik · balandlik · i</b></td></tr>
<tr><td>Ovoz</td><td>1 o'lchov = i bit</td><td><b>V = chastota · i · vaqt · kanallar</b></td></tr>
<tr><td>Uzatish</td><td>—</td><td><b>vaqt = hajm / tezlik</b></td></tr></table>
<div class="ex"><b>Matn:</b> 64 belgili alifbo, 200 belgi. 64 = 2⁶ → 6 bit. 200 · 6 = 1200 bit = <b>150 bayt</b>.</div>
<div class="ex"><b>Rasm:</b> 640×480, 256 rang. 256 = 2⁸ → 8 bit = 1 bayt. 640 · 480 = 307 200 bayt = <b>300 Kbayt</b>.</div>
<div class="ex"><b>Ovoz:</b> 16 kHz, 16 bit (2 bayt), stereo (2 kanal), 2 s. 16 000 · 2 · 2 · 2 = <b>128 000 bayt</b>.</div>
<div class="ex"><b>Uzatish:</b> 500 Kbayt fayl, tezlik 256 000 bit/s. 500 · 1024 · 8 = 4 096 000 bit; 4 096 000 : 256 000 = <b>16 s</b>.</div>
<div class="trap"><b>Tuzoqlar:</b> tezlik bit/s da bo'lsa, hajmni ham bitga o'tkazing. Stereo = 2 kanal — 2 ga ko'paytirishni unutmang.</div>

<h3>4-qadam. Kalkulyatorsiz hisoblash siri</h3>
<p>Sonlarni 2 ning darajasi qilib yozing: 1024 = 2¹⁰, 512 = 2⁹, 16 = 2⁴, 8 = 2³. Ko'paytirishda darajalar <b>qo'shiladi</b>, bo'lishda <b>ayriladi</b>.</p>
<div class="ex">1024×512 rasm, 16 rang: 2¹⁰ · 2⁹ · 2² bit = 2²¹ bit = 2¹⁸ bayt = 2⁸ Kbayt = <b>256 Kbayt</b>.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 8 ta mashq</summary>
<ol><li>5 Kbayt necha bit?</li><li>32 768 bit necha Kbayt?</li><li>1 dan 64 gacha o'ylangan sonni topish uchun necha bit kerak?</li><li>32 belgili alifboda 80 belgili xabar necha bayt?</li><li>512×256 rasm, 256 rang — necha Kbayt?</li><li>8 kHz, 16 bit, mono, 4 s ovoz — necha bayt?</li><li>64 Kbayt fayl 8192 bit/s tezlikda necha soniyada uzatiladi?</li><li>128×128 rasm 2 Kbayt joy egallaydi. Nechta rang bor?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>40 960</b> (5 · 1024 · 8)</li><li><b>4</b> (32 768 : 8 : 1024)</li><li><b>6</b> (2⁶ = 64)</li><li><b>50</b> (5 bit · 80 = 400 bit)</li><li><b>128</b> (512 · 256 bayt)</li><li><b>64 000</b> (8000 · 2 · 4)</li><li><b>64</b> (64 · 1024 · 8 : 8192)</li><li><b>2</b> (16 384 bit : 16 384 piksel = 1 bit → 2¹)</li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>N = 2ⁱ (Hartli).</li><li>Narvon: bit ×8 bayt ×1024 Kbayt ×1024 Mbayt…</li><li>Matn I = K·i; rasm V = W·H·i; ovoz V = f·i·t·k; vaqt = V / v.</li><li>Birliklarni bir xil qiling, keyin hisoblang.</li></ol></div>` },

m: { m: 20, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> har qanday mantiqiy ifodani hisoblaysiz, rostlik jadvalini tuzasiz va soddalashtirish savollarida adashmaysiz.</div>
<p class="lead">Mantiq algebrasi — hayotdagi "ha / yo'q" qarorlarining matematikasi. Faqat ikki qiymat bor: <b>1 — rost</b>, <b>0 — yolg'on</b>.</p>

<h3>1-qadam. Amallarni hayotiy misolda tushunamiz</h3>
<table><tr><th>Amal</th><th>Hayotda</th><th>Qachon rost (1)?</th></tr>
<tr><td><b>¬A</b> — EMAS</td><td>"Yomg'ir yog'mayapti"</td><td>A yolg'on bo'lsa</td></tr>
<tr><td><b>A ∧ B</b> — VA</td><td>Qattiqqo'l ota: "Darsni qilsang <b>va</b> xonani yig'ishtirsang, sayrga chiqasan"</td><td>faqat <b>ikkalasi</b> 1 bo'lsa</td></tr>
<tr><td><b>A ∨ B</b> — YOKI</td><td>Yumshoq ona: "Darsni qilsang <b>yoki</b> xonani yig'ishtirsang — chiqasan"</td><td><b>kamida bittasi</b> 1 bo'lsa</td></tr>
<tr><td><b>A → B</b> — "agar … u holda"</td><td>Va'da: "Agar yomg'ir yog'sa, soyabon olaman"</td><td>faqat <b>1 → 0</b> yolg'on (yomg'ir yog'di, soyabon olmadim — va'da buzildi)</td></tr>
<tr><td><b>A ↔ B</b> — teng kuchli</td><td>"Imtihondan o'tsam — shunda va faqat shunda xursandman"</td><td>qiymatlar <b>bir xil</b> bo'lsa</td></tr>
<tr><td><b>A ⊕ B</b> — XOR</td><td>"Yo choy, yo qahva — ikkalasi emas"</td><td>qiymatlar <b>har xil</b> bo'lsa</td></tr></table>
<div class="key"><b>Eng muhim qoida:</b> implikatsiya faqat bitta holda yolg'on — <b>rostdan yolg'on chiqqanda (1 → 0)</b>. "Agar 2 &gt; 3 bo'lsa, oy pishloqdan" — bu <b>rost</b>, chunki shart yolg'on (0 → istalgan = 1).</div>

<h3>2-qadam. To'liq rostlik jadvali</h3>
<table><tr><th>A</th><th>B</th><th>¬A</th><th>A∧B</th><th>A∨B</th><th>A→B</th><th>A↔B</th><th>A⊕B</th></tr>
<tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td><b>0</b></td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>
<p>n ta o'zgaruvchi → <b>2ⁿ</b> satr: 2 ta → 4, 3 ta → 8, 4 ta → 16.</p>

<h3>3-qadam. Amallar tartibi — xuddi matematikadagidek</h3>
<p><b>qavs → ¬ → ∧ → ∨ → → → ↔</b>. Eslab qolish: ¬ — "minus", ∧ — "ko'paytirish", ∨ — "qo'shish".</p>
<div class="ex">A = 1, B = 0, C = 1: (A ∨ B) ∧ ¬C<br>1) A ∨ B = 1 ∨ 0 = 1 &nbsp; 2) ¬C = 0 &nbsp; 3) 1 ∧ 0 = <b>0</b></div>

<h3>4-qadam. Qonunlar — soddalashtirish uchun</h3>
<table><tr><td><b>De Morgan</b></td><td>¬(A ∧ B) = ¬A ∨ ¬B; &nbsp; ¬(A ∨ B) = ¬A ∧ ¬B</td></tr>
<tr><td>Implikatsiyani yo'qotish</td><td>A → B = ¬A ∨ B</td></tr><tr><td>Ikki karra inkor</td><td>¬¬A = A</td></tr>
<tr><td>Yutilish</td><td>A ∨ (A ∧ B) = A; &nbsp; A ∧ (A ∨ B) = A</td></tr>
<tr><td>Yopishtirish</td><td>(A ∧ B) ∨ (A ∧ ¬B) = A</td></tr>
<tr><td>Doimiylar</td><td>A ∨ ¬A = 1; A ∧ ¬A = 0; A ∨ 1 = 1; A ∧ 0 = 0</td></tr></table>
<p><b>De Morgan so'z bilan:</b> "Ikkalasi birga kelmadi" = "kamida bittasi kelmadi". Inkor qavs ichiga kirsa — har bir harf inkor bo'ladi va <b>∧ ↔ ∨ almashadi</b>.</p>
<div class="key"><b>Testdagi hiyla:</b> soddalashtirishda shubha bo'lsa, A = 0, B = 1 va A = 1, B = 0 ni qo'yib ko'ring. To'g'ri variant berilgan ifoda bilan har doim bir xil chiqadi.</div>

<h3>5-qadam. "Nechta to'plamda rost?"</h3>
<p>Barcha to'plamlarni tekshirish shart emas — qachon rostligini o'ylang yoki teskarisini sanang:</p>
<div class="ex">A ∨ B ∨ C — faqat 000 da yolg'on → 8 − 1 = <b>7</b><br>(A ∧ B) ∨ C — C = 1 da 4 ta, C = 0 da faqat A = B = 1 → <b>5</b></div>
<div class="trap"><b>Tuzoqlar:</b> A → B ni B → A bilan aralashtirish; De Morgan'da ∧/∨ almashtirishni unutish; ¬A ∧ B ni ¬(A ∧ B) deb o'qish.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 7 ta mashq</summary>
<ol><li>A = 1, B = 0: A ∧ B, A ∨ B, A → B, B → A = ?</li><li>A = 0, B = 1, C = 1: (A ∨ B) ∧ ¬C = ?</li><li>¬(A ∨ B) ga teng ifoda?</li><li>A ∧ (B ∨ C) nechta to'plamda rost?</li><li>A ∨ (A ∧ B) = ?</li><li>5 ta o'zgaruvchi — rostlik jadvalida nechta satr?</li><li>"Agar 2 &gt; 3 bo'lsa, Toshkent — poytaxt" — rostmi?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>0, 1, 0, 1</b></li><li><b>0</b> (1 ∧ 0)</li><li><b>¬A ∧ ¬B</b></li><li><b>3</b> (A = 1 va B ∨ C ning 3 holati)</li><li><b>A</b> (yutilish)</li><li><b>32</b></li><li><b>Rost</b> (0 → 1 = 1)</li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>∧ — ikkalasi 1; ∨ — kamida bittasi 1; → — faqat 1→0 yolg'on; ↔ — teng; ⊕ — har xil.</li><li>Tartib: ¬, ∧, ∨, →, ↔.</li><li>De Morgan: inkor ichkariga kirsa ∧ ↔ ∨.</li><li>Jadval satrlari = 2ⁿ.</li></ol></div>` },

a: { m: 30, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> algoritm xossalari va turlarini bilasiz, har qanday kodni "qo'lda ijro etib" natijasini topasiz.</div>
<p class="lead">Algoritm — bu <b>retsept</b>. Osh pishirish retseptida ham aniq qadamlar bor: "guruchni yuv", "sabzini to'g'ra", "suv qaynamaguncha kut". Kompyuter uchun ham xuddi shunday — faqat juda aniq bo'lishi kerak.</p>
<div class="fact"><b>Bilasizmi?</b> "Algoritm" so'zi buyuk bobomiz <b>Muhammad al-Xorazmiy</b> nomining lotincha shakli — "Algoritmi" dan kelib chiqqan.</div>

<h3>1-qadam. 5 ta xossa — retsept misolida</h3>
<table><tr><th>Xossa</th><th>Ma'nosi</th><th>Retseptda</th></tr>
<tr><td><b>Diskretlik</b></td><td>alohida qadamlardan iborat</td><td>1-qadam, 2-qadam…</td></tr>
<tr><td><b>Tushunarlilik</b></td><td>ijrochi biladigan buyruqlar</td><td>oshpaz "qovur"ni tushunadi</td></tr>
<tr><td><b>Aniqlik</b></td><td>har qadam bir ma'noli</td><td>"tuz sep" emas, "1 choy qoshiq tuz"</td></tr>
<tr><td><b>Natijaviylik</b></td><td>chekli qadamda natija</td><td>oxirida osh tayyor bo'ladi</td></tr>
<tr><td><b>Ommaviylik</b></td><td>bir turdagi barcha masalalarga</td><td>5 kishilik ham, 10 kishilik ham</td></tr></table>

<h3>2-qadam. Turlari va blok-sxema</h3>
<p><b>Chiziqli</b> — ketma-ket (choy damlash). <b>Tarmoqlanuvchi</b> — shart bor: "agar yomg'ir yog'sa — soyabon ol". <b>Takrorlanuvchi</b> — sikl: "10 marta o'tir-tur".</p>
<table><tr><td>Oval</td><td>boshlanish / tugash</td></tr><tr><td>Parallelogramm</td><td>kiritish / chiqarish</td></tr><tr><td>To'g'ri to'rtburchak</td><td>amal, hisoblash</td></tr><tr><td><b>Romb</b></td><td>shart (ha / yo'q)</td></tr><tr><td>Oltiburchak</td><td>parametrli sikl</td></tr></table>

<h3>3-qadam. Asosiy ko'nikma — kodni "qo'lda ijro etish"</h3>
<p>Kompyuter o'rniga o'zingiz ishlaysiz. Har bir o'zgaruvchi uchun ustun chizasiz va har qadamda yangi qiymatni yozasiz (<b>trassirovka jadvali</b>).</p>
<div class="ex"><pre>s = 0
i = 10
while i > 0:
    s = s + i
    i = i - 3</pre>
<table><tr><th>qadam</th><th>shart i &gt; 0</th><th>s</th><th>i</th></tr><tr><td>boshi</td><td>—</td><td>0</td><td>10</td></tr><tr><td>1</td><td>10 &gt; 0 ha</td><td>10</td><td>7</td></tr><tr><td>2</td><td>7 &gt; 0 ha</td><td>17</td><td>4</td></tr><tr><td>3</td><td>4 &gt; 0 ha</td><td>21</td><td>1</td></tr><tr><td>4</td><td>1 &gt; 0 ha</td><td>22</td><td>−2</td></tr><tr><td>—</td><td>−2 &gt; 0 yo'q — to'xtaydi</td><td><b>22</b></td><td></td></tr></table></div>
<div class="trap"><b>Eng ko'p xato:</b> sikl tugashini noto'g'ri aniqlash. Shart <b>har safar boshida</b> tekshiriladi va yolg'on bo'lgan zahoti sikl to'xtaydi.</div>

<h3>4-qadam. Bilishingiz shart bo'lgan 6 ta klassik algoritm</h3>
<table><tr><td><b>Raqamlar yig'indisi</b></td><td><code>n % 10</code> — oxirgi raqam, <code>n // 10</code> — uni o'chiradi. 1234 → 4 + 3 + 2 + 1 = 10</td></tr>
<tr><td><b>EKUB (Evklid)</b></td><td>(a, b) → (b, a % b), b = 0 bo'lguncha. (48, 36) → (36, 12) → (12, 0) → <b>12</b></td></tr>
<tr><td><b>Tub son</b></td><td>2 dan √n gacha bo'luvchi yo'q bo'lsa — tub</td></tr>
<tr><td><b>Faktorial</b></td><td>5! = 1·2·3·4·5 = 120</td></tr>
<tr><td><b>Fibonachchi</b></td><td>1, 1, 2, 3, 5, 8, 13, 21 — har biri oldingi ikkitasining yig'indisi</td></tr>
<tr><td><b>Minimum</b></td><td>birinchisini "eng kichik" deb olib, qolganlarini solishtirish</td></tr></table>

<h3>5-qadam. Qidiruv va saralash — telefon kitobchasi</h3>
<p><b>Chiziqli qidiruv</b> — kitobni birinchi betdan varaqlash: O(n). <b>Ikkilik qidiruv</b> — kitobni o'rtasidan ochib, kerakli yarmini qoldirish: O(log n). 1024 ta ism → atigi <b>10 qadam</b>. Lekin faqat <b>tartiblangan</b> ro'yxatda ishlaydi!</p>
<table><tr><th>Algoritm</th><th>Murakkablik</th></tr><tr><td>Chiziqli qidiruv</td><td>O(n)</td></tr><tr><td>Ikkilik qidiruv</td><td>O(log n)</td></tr><tr><td>Pufakcha, tanlab, qo'yib saralash</td><td>O(n²)</td></tr><tr><td>Birlashtirib (merge), tezkor (quick)</td><td>O(n log n)</td></tr></table>

<h3>6-qadam. Rekursiya — matryoshka</h3>
<p>Funksiya o'zini chaqiradi — xuddi matryoshka ichida kichikroq matryoshka. Eng kichigi — <b>to'xtash sharti</b>. Hisoblashda <b>pastdan yuqoriga</b> yuring:</p>
<div class="ex">f(0) = 1, f(n) = f(n−1) + 2n → f(1) = 3, f(2) = 7, f(3) = 13, f(4) = <b>21</b></div>

<h3>7-qadam. Pascal — eski testlarda ko'p uchraydi</h3>
<table><tr><th>Pascal</th><th>Python</th><th>Ma'nosi</th></tr>
<tr><td><code>x := 5</code></td><td><code>x = 5</code></td><td>qiymat berish</td></tr><tr><td><code>a = b</code></td><td><code>a == b</code></td><td>taqqoslash</td></tr><tr><td><code>&lt;&gt;</code></td><td><code>!=</code></td><td>teng emas</td></tr>
<tr><td><code>div</code>, <code>mod</code></td><td><code>//</code>, <code>%</code></td><td>butun bo'lish, qoldiq</td></tr><tr><td><code>sqr(x)</code>, <code>sqrt(x)</code></td><td><code>x**2</code>, <code>x**0.5</code></td><td>kvadrat, ildiz</td></tr>
<tr><td><code>trunc</code>, <code>round</code></td><td><code>int</code>, <code>round</code></td><td>kasrni tashlash, yaxlitlash</td></tr><tr><td><code>for i := 1 to 5 do</code></td><td><code>for i in range(1, 6):</code></td><td>Pascal da <b>5 ham kiradi!</b></td></tr>
<tr><td><code>begin … end</code></td><td>chekinish</td><td>blok</td></tr></table>
<div class="trap"><b>Tuzoq:</b> <code>sqr</code> — kvadrat, <code>sqrt</code> — ildiz. Pascal <code>for</code> da oxirgi son kiradi, Python <code>range</code> da kirmaydi.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 8 ta mashq</summary>
<ol><li><code>s = 0; for i in range(1, 5): s += i * 2</code> — s = ?</li><li><code>n = 345</code> raqamlari yig'indisi algoritmi natijasi?</li><li><code>x = 1; k = 0; while x &lt; 50: x *= 2; k += 1</code> — k = ?</li><li>EKUB(84, 36) = ?</li><li>512 ta elementli tartiblangan massivda ikkilik qidiruv necha qadam?</li><li>Pascal: <code>s := 0; for i := 2 to 5 do s := s + i;</code> — s = ?</li><li>Blok-sxemada shart qaysi shakl?</li><li>f(1) = 1, f(n) = f(n−1) · n. f(5) = ?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>20</b> (2 + 4 + 6 + 8)</li><li><b>12</b></li><li><b>6</b> (x: 2, 4, 8, 16, 32, 64)</li><li><b>12</b></li><li><b>9</b> (2⁹ = 512)</li><li><b>14</b> (2 + 3 + 4 + 5)</li><li><b>Romb</b></li><li><b>120</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>5 xossa: diskretlik, tushunarlilik, aniqlik, natijaviylik, ommaviylik.</li><li>Romb — shart, parallelogramm — kiritish/chiqarish.</li><li>Kodni trassirovka jadvali bilan yeching.</li><li>Ikkilik qidiruv — faqat tartiblangan massivda, O(log n).</li></ol></div>` },

p: { m: 45, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> "dastur nima chiqaradi?" savollarini ishonch bilan yechasiz va 5 ta eng xavfli tuzoqqa tushmaysiz.</div>
<p class="lead">Python savollari testda eng ko'p ball beradi va eng ko'p ball yo'qotiladigan joy ham shu. Yaxshi xabar: hammasi 8 ta qoidaga tayanadi.</p>

<h3>1-qadam. O'zgaruvchi — yorliqli quti</h3>
<p><code>x = 5</code> — "x" yorlig'i yopishtirilgan qutiga 5 ni soldik. <code>x = x + 3</code> — qutidan olib, 3 qo'shib, qaytarib soldik: endi 8. <code>x += 3</code> — xuddi shu, qisqa yozuv.</p>

<h3>2-qadam. Arifmetika — 3 xil bo'lish</h3>
<table><tr><th>Amal</th><th>Misol</th><th>Natija</th><th>Eslab qolish</th></tr>
<tr><td><code>/</code></td><td>7 / 2; 6 / 3</td><td>3.5; <b>2.0</b></td><td>doim kasr (float)</td></tr>
<tr><td><code>//</code></td><td>7 // 2; −7 // 2</td><td>3; <b>−4</b></td><td>pastga (kichik tomonga) yaxlitlaydi</td></tr>
<tr><td><code>%</code></td><td>7 % 2; −7 % 3</td><td>1; <b>2</b></td><td>qoldiq bo'luvchi ishorasida</td></tr>
<tr><td><code>**</code></td><td>2 ** 3 ** 2</td><td>512</td><td>o'ngdan chapga: 3² = 9, 2⁹</td></tr>
<tr><td><code>round</code></td><td>round(2.5); round(3.5)</td><td><b>2</b>; 4</td><td>.5 — eng yaqin <b>juft</b> songa</td></tr>
<tr><td><code>int</code></td><td>int(3.9); int(−3.9)</td><td>3; −3</td><td>kasrni shunchaki kesadi</td></tr></table>
<div class="ex">−7 // 2: −3,5 ni <b>pastga</b> (son o'qida chapga) yaxlitlaymiz → <b>−4</b>. Termometrni tasavvur qiling: −3,5 dan pastda −4 turadi.</div>

<h3>3-qadam. Satrlar — raqamlangan o'rindiqlar</h3>
<p>Satr — avtobusdagi o'rindiqlar. Raqamlash <b>0 dan</b> boshlanadi. Orqadan esa −1, −2…</p>
<pre>  P   y   t   h   o   n
  0   1   2   3   4   5
 -6  -5  -4  -3  -2  -1</pre>
<p><b>Kesma <code>s[a:b]</code></b> — "a-bekatdan b-bekat<b>gacha</b>": a kiradi, <b>b kirmaydi</b>.</p>
<div class="ex"><code>s[0]</code> = 'P' · <code>s[-1]</code> = 'n' · <code>s[1:4]</code> = 'yth' · <code>s[:2]</code> = 'Py' · <code>s[::2]</code> = 'Pto' (har ikkinchisi) · <code>s[::-1]</code> = 'nohtyP' (teskari)</div>
<p>Metodlar: <code>upper()</code> KATTA, <code>lower()</code> kichik, <code>title()</code> Har So'z Boshi, <code>strip()</code> chetdagi bo'shliqlar, <code>replace(a, b)</code> almashtirish, <code>split(",")</code> → ro'yxat, <code>"-".join(r)</code> → satr, <code>count(x)</code>, <code>find(x)</code> → indeks, <code>len(s)</code> — uzunlik (bo'shliq ham belgi!).</p>
<p><code>"ab" * 3</code> = 'ababab' · <code>"12" + "3"</code> = '123' · <code>"5" + 5</code> → <b>xato</b>. Satr o'zgarmas: <code>s[0] = "J"</code> → xato.</p>

<h3>4-qadam. range — zinapoya</h3>
<p><code>range(boshi, oxiri, qadam)</code> — zinapoyadan yurish. <b>Oxirgi pog'onaga chiqilmaydi.</b></p>
<pre>range(5)          → 0 1 2 3 4
range(2, 6)       → 2 3 4 5
range(1, 10, 3)   → 1 4 7
range(10, 0, -3)  → 10 7 4 1</pre>

<h3>5-qadam. Ro'yxatlar — poyezd vagonlari</h3>
<table><tr><td><code>append(x)</code></td><td>oxiriga <b>bitta</b> vagon (ro'yxat qo'shsangiz ham bitta vagon)</td></tr><tr><td><code>extend([..])</code></td><td>har bir elementni alohida vagon qilib ulaydi</td></tr>
<tr><td><code>insert(i, x)</code></td><td>i-o'ringa qo'yadi</td></tr><tr><td><code>pop()</code></td><td>oxirgisini uzib, qaytaradi</td></tr><tr><td><code>remove(x)</code></td><td>birinchi uchragan x ni olib tashlaydi</td></tr>
<tr><td><code>sort()</code></td><td>joyida saralaydi, <b>None</b> qaytaradi</td></tr><tr><td><code>sorted(a)</code></td><td>yangi saralangan ro'yxat, a o'zgarmaydi</td></tr></table>
<div class="trap"><b>Havola tuzog'i:</b> <code>b = a</code> — yangi poyezd emas, <b>bitta poyezdga ikkinchi nom</b>. b o'zgarsa, a ham o'zgaradi. Nusxa: <code>a.copy()</code> yoki <code>a[:]</code>.</div>
<p>Ro'yxat generatori: <code>[x*x for x in range(5) if x % 2 == 0]</code> → "0..4 dan juftlarini olib kvadratini yoz" → [0, 4, 16].</p>

<h3>6-qadam. Kortej, lug'at, to'plam</h3>
<table><tr><td><b>tuple</b> <code>(1, 2)</code></td><td>o'zgarmas ro'yxat. <code>a, b = b, a</code> — o'rin almashtirish</td></tr><tr><td><b>dict</b> <code>{"ism": "Ali"}</code></td><td>lug'at: kalit → qiymat. <code>d["ism"]</code>, <code>d.get("x", 0)</code>, <code>keys() values() items()</code></td></tr><tr><td><b>set</b> <code>{1, 2, 2}</code></td><td>takrorsiz to'plam → {1, 2}. <code>&amp;</code> kesishma, <code>|</code> birlashma</td></tr></table>

<h3>7-qadam. Mantiq — rost va yolg'on qiymatlar</h3>
<p><b>Yolg'on (False) hisoblanadi:</b> <code>0, 0.0, "", [], {}, None, False</code>. Qolgan hammasi rost — hatto <code>"0"</code>, <code>" "</code> va <code>[0]</code>!</p>
<p><code>or</code> — birinchi <b>rost</b> qiymatni qaytaradi; <code>and</code> — birinchi <b>yolg'on</b>ni. Hech biri topilmasa — oxirgisini.</p>
<div class="ex"><code>0 or 5</code> → 5 · <code>4 and 0</code> → 0 · <code>10 and 0 or 3</code> → (0) or 3 → <b>3</b> · <code>True + True</code> → 2</div>
<p><code>if / elif / else</code> — birinchi rost shart bajariladi, qolganlari <b>tekshirilmaydi</b>. <code>1 &lt; 3 &lt; 2</code> → False (zanjir: 1&lt;3 <b>va</b> 3&lt;2).</p>

<h3>8-qadam. Sikllar va funksiyalar</h3>
<ul><li><code>break</code> — sikldan chiqish; <code>continue</code> — keyingi aylanishga o'tish.</li><li>Sikl tugagach o'zgaruvchi oxirgi qiymatini saqlaydi.</li><li><code>return</code> yo'q bo'lsa — funksiya <b>None</b> qaytaradi.</li><li><code>def f(a, b=2)</code> — b berilmasa 2 olinadi.</li><li><code>lambda x: x * 2</code> — bir qatorli funksiya. <code>zip</code> eng qisqa ro'yxat bo'yicha to'xtaydi; <code>enumerate</code> → (indeks, element).</li></ul>
<div class="key"><b>Testda strategiya:</b> o'zgaruvchilarni qog'ozga ustun qilib yozing. Natija <b>formatiga</b> qarang: 2 va 2.0, '1' va 1, [1, 2] va (1, 2) — har xil javoblar!</div>
<div class="trap"><b>Top-5 tuzoq:</b> 1) range oxiri kirmaydi; 2) −7 // 2 = −4; 3) / doim float; 4) sort() → None; 5) <code>[[0]*2]*2</code> — ichki ro'yxatlar bitta obyekt.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 12 ta mashq</summary>
<ol><li><code>print(9 // 4, 9 % 4, 9 / 4)</code></li><li><code>s = "dastur"; print(s[1:4], s[-1])</code></li><li><code>print(list(range(2, 11, 3)))</code></li><li><code>a = [1, 2, 3]; b = a; b[0] = 9; print(a)</code></li><li><code>print(3 * "ab" + "c")</code></li><li><code>print(len("a b c"))</code></li><li><code>x = [5, 2, 7]; print(x.sort(), sorted(x)[-1])</code></li><li><code>print(bool("0"), bool(0))</code></li><li><code>def f(a, b=3): return a + b</code> → <code>print(f(2), f(2, 5))</code></li><li><code>print(0 or 5, 4 and 0)</code></li><li><code>print(-9 // 2)</code></li><li><code>d = {"x": 1}; d["x"] += 4; print(d)</code></li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>2 1 2.25</b></li><li><b>ast r</b></li><li><b>[2, 5, 8]</b></li><li><b>[9, 2, 3]</b> — havola!</li><li><b>abababc</b></li><li><b>5</b> — bo'shliqlar ham belgi</li><li><b>None 7</b></li><li><b>True False</b></li><li><b>5 7</b></li><li><b>5 0</b></li><li><b>−5</b></li><li><b>{'x': 5}</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>/ float, // pastga, % qoldiq, ** o'ngdan.</li><li>Indeks 0 dan; kesma va range oxiri kirmaydi.</li><li>b = a — nusxa emas.</li><li>Yolg'on: 0, "", [], {}, None. "0" — rost.</li><li>or — birinchi rost, and — birinchi yolg'on.</li><li>return yo'q → None; sort() → None.</li></ol></div>` },

e: { m: 25, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> nusxalangan formulani bir qarashda topasiz, funksiyalar natijasini hisoblaysiz va xato kodlarini taniysiz.</div>
<h3>1-qadam. Katak manzili — kinoteatrdagi o'rin</h3>
<p>Kinoteatr chiptasida "C qator, 7-o'rin" yozilgandek, Excelda katak manzili: <b>ustun harfi + satr raqami</b> — <code>C7</code>. Diapazon <code>B2:D5</code> — B dan D gacha (3 ustun) va 2 dan 5 gacha (4 satr) to'rtburchak: 3 × 4 = <b>12 katak</b>.</p>

<h3>2-qadam. $ — mix (qoziq)</h3>
<p>Formulani nusxalaganda havolalar xuddi ko'chayotgan odam bilan birga yuradi. <b>$ belgisi — mix:</b> u qoqilgan qism joyidan qimirlamaydi.</p>
<table><tr><th>Havola</th><th>Ustun</th><th>Satr</th></tr><tr><td><code>A1</code></td><td>yuradi</td><td>yuradi</td></tr><tr><td><code>$A$1</code></td><td>mixlangan</td><td>mixlangan</td></tr><tr><td><code>$A1</code></td><td>mixlangan</td><td>yuradi</td></tr><tr><td><code>A$1</code></td><td>yuradi</td><td>mixlangan</td></tr></table>
<div class="ex"><b>3 qadamli usul.</b> D4 dagi <code>=B$2+$C3</code> → E6 ga nusxalandi.<br>1) Qancha siljidi? Ustun D → E: <b>+1</b>; satr 4 → 6: <b>+2</b>.<br>2) <code>B$2</code>: ustun yuradi B → C, satr mixlangan → <b>C$2</b>.<br>3) <code>$C3</code>: ustun mixlangan, satr 3 → 5 → <b>$C5</b>.<br>Javob: <b>=C$2+$C5</b></div>
<div class="trap"><b>Tuzoq:</b> ustun siljishini satrga, satrnikini ustunga qo'shib yuborish. Siljishni avval alohida yozib oling: "ustun +1, satr +2".</div>

<h3>3-qadam. Funksiyalar</h3>
<table><tr><th>Funksiya</th><th>Vazifasi</th><th>Misol (A1:A4 = 4, 8, 6, 2)</th></tr>
<tr><td><code>SUM</code></td><td>yig'indi</td><td>20</td></tr><tr><td><code>AVERAGE</code></td><td>o'rtacha</td><td>5</td></tr><tr><td><code>MIN / MAX</code></td><td>eng kichik / katta</td><td>2 / 8</td></tr>
<tr><td><code>COUNT</code></td><td>son yozilgan kataklar soni</td><td>4</td></tr><tr><td><code>COUNTIF(A1:A4;"&gt;5")</code></td><td>shartga mos kataklar <b>soni</b></td><td>2</td></tr><tr><td><code>SUMIF(A1:A4;"&gt;5")</code></td><td>shartga mos qiymatlar <b>yig'indisi</b></td><td>14</td></tr>
<tr><td><code>IF(shart; ha; yo'q)</code></td><td>shartga qarab qiymat</td><td>IF(A1&gt;5;"katta";"kichik") → kichik</td></tr><tr><td><code>ROUND, INT, MOD, LEN</code></td><td>yaxlitlash, pastga butun, qoldiq, uzunlik</td><td>MOD(17;5) = 2</td></tr></table>
<p>Amallar tartibi: <b>^</b> daraja → <b>* /</b> → <b>+ −</b>. <code>=2+3*2^2</code> = 2 + 3·4 = <b>14</b>. Ruscha/o'zbekcha sozlamada argumentlar <code>;</code> bilan, kasr vergul bilan (3,5).</p>

<h3>4-qadam. Ruscha funksiyalar (eski testlarda shunday)</h3>
<table><tr><th>Ruscha</th><th>Inglizcha</th><th>Vazifasi</th></tr>
<tr><td>СУММ</td><td>SUM</td><td>yig'indi</td></tr><tr><td>СРЗНАЧ</td><td>AVERAGE</td><td>o'rtacha</td></tr><tr><td>МИН / МАКС</td><td>MIN / MAX</td><td>eng kichik / katta</td></tr>
<tr><td>СЧЁТ / СЧЁТЕСЛИ</td><td>COUNT / COUNTIF</td><td>sanash / shart bilan sanash</td></tr><tr><td>ЕСЛИ</td><td>IF</td><td>shart</td></tr><tr><td>И / ИЛИ / НЕ</td><td>AND / OR / NOT</td><td>VA / YOKI / EMAS</td></tr>
<tr><td>ИСТИНА / ЛОЖЬ</td><td>TRUE / FALSE</td><td>rost / yolg'on</td></tr><tr><td>КОРЕНЬ</td><td>SQRT</td><td>kvadrat ildiz</td></tr><tr><td>СТЕПЕНЬ</td><td>POWER</td><td>daraja</td></tr>
<tr><td>ЦЕЛОЕ</td><td>INT</td><td>pastga: ЦЕЛОЕ(−6,9) = −7</td></tr><tr><td>ОКРУГЛ</td><td>ROUND</td><td>yaxlitlash</td></tr><tr><td>ОСТАТ</td><td>MOD</td><td>qoldiq</td></tr>
<tr><td>ЗНАК</td><td>SIGN</td><td>ishora: −1, 0 yoki 1</td></tr><tr><td>ДЛСТР</td><td>LEN</td><td>belgilar soni: ДЛСТР(3,1415) = 6</td></tr></table>

<h3>5-qadam. Xato kodlari — Excelning "shikoyatlari"</h3>
<table><tr><td><code>#DIV/0!</code></td><td>"Nolga bo'la olmayman!"</td></tr><tr><td><code>#NAME?</code></td><td>"Bunday funksiyani tanimayman" (=SUMM)</td></tr><tr><td><code>#REF!</code></td><td>"Men qaragan katak o'chirib yuborilgan"</td></tr><tr><td><code>#VALUE!</code></td><td>"Matnni songa qo'sha olmayman"</td></tr><tr><td><code>#N/A</code></td><td>"Qidirgan qiymatingiz yo'q"</td></tr><tr><td><code>####</code></td><td>"Menga joy tor — ustunni kengaytiring"</td></tr></table>

<details class="chk"><summary>O'zingizni sinab ko'ring — 9 ta mashq</summary>
<ol><li>B2 dagi <code>=A1+C1</code> → C3 ga. Natija?</li><li>A3 dagi <code>=$B1*C$2</code> → C5 ga. Natija?</li><li>D1 dagi <code>=SUM(A$1:C1)</code> → D4 ga. Natija?</li><li>A1:D3 da nechta katak?</li><li>A1:A5 = 3, 5, 8, 2, 5. <code>=COUNTIF(A1:A5;"&gt;=5")</code> = ?</li><li>A1 = 10. <code>=IF(A1&gt;10;"katta";"kichik")</code> = ?</li><li><code>=2^3+4*2</code> = ?</li><li><code>=ЦЕЛОЕ(-2,5)</code> = ?</li><li><code>=AVERAGE(2;4;9)</code> = ?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>=B2+D2</b></li><li><b>=$B3*E$2</b></li><li><b>=SUM(A$1:C4)</b></li><li><b>12</b> (4 × 3)</li><li><b>3</b> (5, 8, 5)</li><li><b>kichik</b> (10 &gt; 10 yolg'on)</li><li><b>16</b> (8 + 8)</li><li><b>−3</b></li><li><b>5</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>$ — mix: qoqilgan qism ko'chmaydi.</li><li>Avval siljishni yozing: ustun ±, satr ±.</li><li>COUNTIF — soni, SUMIF — yig'indisi.</li><li>^ → * / → + −.</li><li>ЦЕЛОЕ manfiyda pastga: −6,9 → −7.</li></ol></div>` },

h: { m: 20, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> HTML sahifa tuzilishini, asosiy teglarni va CSS ning vazifasini bilasiz.</div>
<h3>1-qadam. Uy qurilishi o'xshatishi</h3>
<table><tr><td><b>HTML</b></td><td>uyning devorlari va xonalari — <b>tuzilish</b></td></tr><tr><td><b>CSS</b></td><td>bo'yoq, gilam, parda — <b>tashqi ko'rinish</b></td></tr><tr><td><b>JavaScript</b></td><td>elektr va eshik qo'ng'irog'i — <b>harakat</b></td></tr></table>
<div class="trap"><b>Tuzoq:</b> HTML — <b>dasturlash tili emas</b>, gipermatnli <b>belgilash</b> (markerlash) tili. U hisoblamaydi.</div>

<h3>2-qadam. Teg — quti qopqoqlari</h3>
<p>Teg — matnni o'rab turgan quti: <b>ochuvchi</b> <code>&lt;b&gt;</code> va <b>yopuvchi</b> <code>&lt;/b&gt;</code> (slesh bilan). Qutilar bir-birining ichiga to'g'ri joylanadi — avval ichkisi yopiladi:</p>
<pre>To'g'ri:   &lt;p&gt;Salom &lt;b&gt;dunyo&lt;/b&gt;&lt;/p&gt;
Xato:      &lt;p&gt;Salom &lt;b&gt;dunyo&lt;/p&gt;&lt;/b&gt;</pre>
<p><b>Yakka teglar</b> (qopqog'i bitta): <code>&lt;br&gt; &lt;hr&gt; &lt;img&gt; &lt;input&gt; &lt;meta&gt; &lt;link&gt;</code>.</p>

<h3>3-qadam. Sahifa skeleti — odam tanasi</h3>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;                      ← butun tana
  &lt;head&gt;                    ← bosh: ko'rinmaydigan "fikrlar"
    &lt;title&gt;Vkladka nomi&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;                    ← gavda: ko'rinadigan hamma narsa
    &lt;h1&gt;Sarlavha&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>

<h3>4-qadam. Teglar jadvali</h3>
<table><tr><td><code>&lt;h1&gt;…&lt;h6&gt;</code></td><td>sarlavhalar (h1 eng katta)</td></tr><tr><td><code>&lt;p&gt;</code></td><td>abzats</td></tr><tr><td><code>&lt;b&gt; &lt;i&gt; &lt;u&gt;</code></td><td>qalin, kursiv, tagiga chizilgan</td></tr>
<tr><td><code>&lt;a href="url" target="_blank"&gt;</code></td><td>havola (yangi oynada)</td></tr><tr><td><code>&lt;img src="rasm.png" alt="izoh"&gt;</code></td><td>rasm, alt — rasm chiqmasa matn</td></tr>
<tr><td><code>&lt;ol&gt;</code> / <code>&lt;ul&gt;</code> + <code>&lt;li&gt;</code></td><td>raqamli (ordered) / belgili ro'yxat + element</td></tr><tr><td><code>&lt;dl&gt; &lt;dt&gt; &lt;dd&gt;</code></td><td>ta'riflar ro'yxati: atama va ta'rif</td></tr>
<tr><td><code>&lt;table&gt; &lt;tr&gt; &lt;td&gt; &lt;th&gt;</code></td><td>jadval, <b>satr</b> (row), katak, sarlavha katak</td></tr><tr><td><code>colspan / rowspan</code></td><td>ustunlarni / satrlarni birlashtirish</td></tr>
<tr><td><code>&lt;form&gt; &lt;input&gt; &lt;button&gt;</code></td><td>forma</td></tr><tr><td><code>&lt;body background="r.jpg" bgcolor="…"&gt;</code></td><td>eski usul: fon rasmi / fon rangi</td></tr></table>

<h3>5-qadam. CSS asoslari</h3>
<pre>p      { color: red; font-size: 18px; }   ← barcha abzatslar
.sinf  { background-color: yellow; }      ← class="sinf" bo'lganlar
#bosh  { text-align: center; }            ← id="bosh" bitta element</pre>
<p><b>Nuqta</b> — class (ko'p elementga), <b>panjara #</b> — id (bitta elementga). Ulash: <code>style="…"</code>, <code>&lt;style&gt;</code>, tashqi fayl <code>&lt;link rel="stylesheet" href="style.css"&gt;</code>.</p>
<div class="trap"><b>Tuzoqlar:</b> head va header, title va h1 ni aralashtirish; color (matn rangi) va background-color (fon) ni almashtirish; tr ni "katak" deb o'ylash.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 6 ta mashq</summary>
<ol><li>Raqamlangan ro'yxat qaysi teg?</li><li>Yangi oynada ochiladigan havolani yozing.</li><li><code>&lt;p&gt;Salom&lt;b&gt;dunyo&lt;/p&gt;&lt;/b&gt;</code> — xatosi nima?</li><li>2 satr, har birida 3 katakli jadvalda nechta tr va td?</li><li><code>#menu</code> va <code>.menu</code> farqi?</li><li><code>&lt;title&gt;</code> qayerda yoziladi?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>&lt;ol&gt;</b></li><li><b>&lt;a href="…" target="_blank"&gt;…&lt;/a&gt;</b></li><li>Teglar noto'g'ri yopilgan — avval <b>&lt;/b&gt;</b>, keyin <b>&lt;/p&gt;</b></li><li><b>2 ta tr, 6 ta td</b></li><li>#menu — <b>id</b> (bitta element), .menu — <b>class</b></li><li><b>&lt;head&gt;</b> ichida</li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>HTML — tuzilish, CSS — ko'rinish, JS — harakat.</li><li>head — xizmat qismi, body — ko'rinadigan qism.</li><li>a href, img src alt, ol/ul/li, table/tr/td.</li><li>. — class, # — id.</li></ol></div>` },

n: { m: 25, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> kompyuter qismlarini, xotira turlarini, tarmoq turlari va protokollarni adashmay ajratasiz.</div>
<h3>1-qadam. Kompyuter — oshxona</h3>
<table><tr><th>Qism</th><th>Oshxonada</th><th>Vazifasi</th></tr>
<tr><td><b>Protsessor (CPU)</b></td><td>oshpaz</td><td>hamma hisoblashni bajaradi; tezligi — takt chastotasi (GHz)</td></tr>
<tr><td><b>Kesh</b></td><td>oshpazning qo'lidagi narsa</td><td>eng tez, eng kichik xotira</td></tr>
<tr><td><b>RAM</b> (tezkor xotira)</td><td>ish stoli</td><td>tez, lekin tok o'chsa — <b>tozalanadi</b></td></tr>
<tr><td><b>HDD / SSD</b></td><td>muzlatgich, ombor</td><td>sekinroq, lekin uzoq saqlaydi</td></tr>
<tr><td><b>ROM</b> (doimiy xotira)</td><td>devordagi retsept kitobi</td><td>faqat o'qiladi; BIOS shu yerda</td></tr>
<tr><td><b>Ona plata</b></td><td>oshxonaning o'zi</td><td>hamma qism shunga ulanadi</td></tr></table>
<p>Tezlik tartibi: <b>registrlar &gt; kesh &gt; RAM &gt; SSD &gt; HDD</b>.</p>

<h3>2-qadam. Kiritish va chiqarish</h3>
<p>Savol bering: "Bu qurilma kompyuterga <b>beradimi</b> yoki kompyuterdan <b>oladimi</b>?"</p>
<table><tr><th>Kiritish (beradi)</th><th>Chiqarish (oladi)</th><th>Ikkalasi</th></tr><tr><td>klaviatura, sichqoncha, skaner, mikrofon, veb-kamera</td><td>monitor, printer, karnay, proyektor</td><td>sensorli ekran, modem, garnitura</td></tr></table>
<p><b>Fon Neyman tamoyillari:</b> ikkilik kod; dastur ma'lumot bilan birga xotirada saqlanadi; buyruqlar ketma-ket bajariladi; xotira manzillanadi.</p>

<h3>3-qadam. Tarmoqlar — o'lchamiga ko'ra</h3>
<table><tr><td><b>LAN</b> (lokal)</td><td>bitta bino: maktab kompyuter xonasi</td></tr><tr><td><b>MAN</b></td><td>shahar</td></tr><tr><td><b>WAN</b> (global)</td><td>mamlakatlar, Internet</td></tr></table>
<p><b>Topologiya</b> — kompyuterlar qanday ulangani: <b>yulduz</b> (hammasi markazdagi kommutatorga — eng ko'p tarqalgan), <b>shina</b> (bitta umumiy kabel — uzilsa hammasi to'xtaydi), <b>halqa</b> (zanjir).</p>

<h3>4-qadam. Protokollar — pochta o'xshatishi</h3>
<table><tr><th>Protokol</th><th>Pochtada</th><th>Vazifasi</th></tr>
<tr><td><b>IP manzil</b></td><td>uy manzili</td><td>kompyuterning raqamli manzili</td></tr>
<tr><td><b>DNS</b></td><td>telefon kitobchasi</td><td>domen nomi → IP manzil</td></tr>
<tr><td><b>DHCP</b></td><td>yangi qo'shniga manzil beruvchi mahalla</td><td>IP ni avtomatik beradi</td></tr>
<tr><td><b>SMTP</b></td><td>xatni pochtaga <b>topshirish</b></td><td>xat yuborish</td></tr>
<tr><td><b>POP3 / IMAP</b></td><td>pochta qutisidan <b>olish</b></td><td>xat qabul qilish</td></tr>
<tr><td><b>HTTP / HTTPS</b></td><td>ochiq / muhrlangan konvert</td><td>veb-sahifalar (S — shifrlangan)</td></tr>
<tr><td><b>FTP</b></td><td>posilka</td><td>fayl uzatish</td></tr></table>
<div class="key"><b>Eslab qolish:</b> <b>S</b>MTP — <b>S</b>end (yuborish). <b>P</b>OP3 — <b>P</b>ochtadan olish.</div>

<h3>5-qadam. Manzillar</h3>
<p><b>IPv4</b> — 4 ta son, har biri <b>0–255</b>, jami 32 bit: 192.168.1.10. <b>IPv6</b> — 128 bit.</p>
<div class="ex">https://maktab.uz/darslar/index.html → protokol <b>https</b> · domen <b>maktab.uz</b> · papka <b>darslar</b> · fayl <b>index.html</b>. <b>.uz</b> — O'zbekiston milliy domeni. <b>@</b> — faqat elektron pochtada.</div>
<p><b>Zamonaviy tushunchalar:</b> bulutli texnologiyalar (ma'lumot masofaviy serverlarda), sun'iy intellekt (neyron tarmoqlar katta ma'lumotda o'qitiladi), IoT (internetga ulangan buyumlar).</p>
<div class="fact"><b>Bilasizmi?</b> 1947-yilda Harvard Mark II kompyuteri ichidan haqiqiy kapalak (inglizcha "bug") topilgan. Dasturdagi xatoni "bag" deb atash shundan mashhur bo'lgan.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 6 ta mashq</summary>
<ol><li>192.168.300.1 — to'g'ri IP manzilmi?</li><li>https://maktab.uz/darslar/index.html — domen qaysi?</li><li>Ham kiritish, ham chiqarish qurilmasiga misol?</li><li>Tok o'chsa qaysi xotira tozalanadi?</li><li>Xat yuborish protokoli?</li><li>Maktabdagi kompyuter xonasi tarmog'i qaysi turga kiradi?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>Yo'q</b> — 300 &gt; 255</li><li><b>maktab.uz</b></li><li><b>Sensorli ekran</b></li><li><b>RAM</b></li><li><b>SMTP</b></li><li><b>LAN</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>RAM — tok o'chsa tozalanadi, ROM — doimiy (BIOS).</li><li>SMTP yuboradi, POP3/IMAP oladi, DNS nom → IP.</li><li>IPv4: 4 son, 0–255, 32 bit.</li><li>LAN — bino, WAN — global. Yulduz — markazda kommutator.</li></ol></div>` },

d: { m: 20, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> jadval, yozuv, maydon, kalitlarni tushunasiz va SQL so'rovining natijasini aniqlaysiz.</div>
<h3>1-qadam. Ma'lumotlar bazasi — sinf jurnali</h3>
<p>Sinf jurnalini tasavvur qiling — bu tayyor jadval:</p>
<table><tr><th>id</th><th>ism</th><th>sinf</th><th>ball</th></tr><tr><td>1</td><td>Ali</td><td>9A</td><td>85</td></tr><tr><td>2</td><td>Vali</td><td>9B</td><td>72</td></tr><tr><td>3</td><td>Lola</td><td>9A</td><td>91</td></tr><tr><td>4</td><td>Sardor</td><td>9A</td><td>64</td></tr><tr><td>5</td><td>Malika</td><td>9B</td><td>88</td></tr></table>
<table><tr><td><b>Yozuv</b></td><td>bitta <b>satr</b> — bitta o'quvchi haqida hamma ma'lumot</td></tr><tr><td><b>Maydon</b></td><td>bitta <b>ustun</b> — ism, sinf, ball</td></tr>
<tr><td><b>Birlamchi kalit</b></td><td>id — xuddi <b>pasport raqami</b>: har kimda yagona, takrorlanmaydi</td></tr><tr><td><b>Tashqi kalit</b></td><td>boshqa jadvaldagi id ga havola — jadvallarni bog'laydi</td></tr>
<tr><td><b>MBBT</b></td><td>bazani boshqaruvchi dastur: MySQL, PostgreSQL, SQLite, MS Access</td></tr></table>

<h3>2-qadam. SQL — kompyuterga inglizcha buyruq</h3>
<p>SQL so'rovini oddiy gap kabi o'qing:</p>
<pre>SELECT ism            ← TANLA: ismni
FROM oquvchilar       ← QAYERDAN: o'quvchilar jadvalidan
WHERE ball > 80       ← QAYSILARINI: bali 80 dan kattalarini
ORDER BY ball DESC;   ← TARTIBLA: ball bo'yicha kamayib</pre>
<div class="ex">Yuqoridagi jadvalda natija: <b>Lola (91), Malika (88), Ali (85)</b>.</div>
<table><tr><th>Buyruq</th><th>Nima qiladi</th></tr><tr><td><code>SELECT … FROM … WHERE …</code></td><td>tanlab ko'rsatadi (* — barcha maydonlar)</td></tr><tr><td><code>INSERT INTO … VALUES (…)</code></td><td>yangi yozuv qo'shadi</td></tr><tr><td><code>UPDATE … SET … WHERE …</code></td><td>o'zgartiradi</td></tr><tr><td><code>DELETE FROM … WHERE …</code></td><td>yozuvlarni o'chiradi</td></tr><tr><td><code>CREATE TABLE</code> / <code>DROP TABLE</code></td><td>jadval yaratadi / butunlay o'chiradi</td></tr></table>
<p><b>AND</b> — ikkala shart; <b>OR</b> — bittasi yetarli. <b>ASC</b> — o'sish (standart), <b>DESC</b> — kamayish. Funksiyalar: <code>COUNT(*)</code> soni, <code>SUM</code>, <code>AVG</code> o'rtacha, <code>MIN</code>, <code>MAX</code>.</p>
<div class="trap"><b>Tuzoq:</b> DELETE — yozuvlarni o'chiradi, jadval qoladi. DROP TABLE — jadvalning o'zini yo'q qiladi.</div>

<h3>3-qadam. MS Access obyektlari</h3>
<p><b>Jadval</b> — saqlash · <b>So'rov</b> — tanlash · <b>Forma</b> — qulay kiritish oynasi · <b>Hisobot</b> — chop etish uchun.</p>

<details class="chk"><summary>O'zingizni sinab ko'ring — yuqoridagi jadval bo'yicha 6 ta so'rov</summary>
<ol><li><code>SELECT ism FROM oquvchilar WHERE ball &gt; 80;</code></li><li><code>SELECT COUNT(*) FROM oquvchilar WHERE sinf = '9A';</code></li><li><code>SELECT AVG(ball) FROM oquvchilar WHERE sinf = '9B';</code></li><li><code>… ORDER BY ball DESC</code> — birinchi kim?</li><li><code>WHERE sinf = '9A' AND ball &lt; 90</code> — kimlar?</li><li><code>SELECT MAX(ball) FROM oquvchilar;</code></li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>Ali, Lola, Malika</b></li><li><b>3</b></li><li><b>80</b> ((72 + 88) : 2)</li><li><b>Lola</b></li><li><b>Ali, Sardor</b></li><li><b>91</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>Satr — yozuv, ustun — maydon.</li><li>Birlamchi kalit — yagona; tashqi kalit — bog'laydi.</li><li>SELECT — tanla, FROM — qayerdan, WHERE — shart, ORDER BY … DESC — kamayib.</li><li>DELETE — yozuvlar, DROP — jadval.</li></ol></div>` },

w: { m: 15, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> tugmalar birikmalarini, fayl turlarini va xavfsizlik qoidalarini bilasiz.</div>
<h3>1-qadam. Tugmalar birikmalari — harflar "gapiradi"</h3>
<table><tr><th>Birikma</th><th>Vazifasi</th><th>Eslab qolish</th></tr>
<tr><td>Ctrl + C</td><td>nusxalash</td><td><b>C</b>opy</td></tr><tr><td>Ctrl + X</td><td>qirqib olish</td><td>X — qaychiga o'xshaydi</td></tr><tr><td>Ctrl + V</td><td>joylash</td><td>C va X ning yonida, "qo'yish belgisi" ✓ ga o'xshaydi</td></tr>
<tr><td>Ctrl + Z / Y</td><td>bekor qilish / qaytarish</td><td>Z — orqaga zig-zag</td></tr><tr><td>Ctrl + S</td><td>saqlash</td><td><b>S</b>ave</td></tr><tr><td>Ctrl + P</td><td>chop etish</td><td><b>P</b>rint</td></tr>
<tr><td>Ctrl + O / N</td><td>ochish / yangi</td><td><b>O</b>pen / <b>N</b>ew</td></tr><tr><td>Ctrl + A</td><td>hammasini belgilash</td><td><b>A</b>ll</td></tr><tr><td>Ctrl + B / I / U</td><td>qalin / kursiv / tagiga chizish</td><td><b>B</b>old / <b>I</b>talic / <b>U</b>nderline</td></tr>
<tr><td>Ctrl + F</td><td>qidirish</td><td><b>F</b>ind</td></tr><tr><td>Alt + F4</td><td>oynani yopish</td><td></td></tr><tr><td>Alt + Tab</td><td>oynalar orasida o'tish</td><td></td></tr><tr><td>F5 (PowerPoint)</td><td>namoyishni boshlash</td><td>Shift + F5 — joriy slayddan</td></tr><tr><td>Shift + Delete</td><td>savatchasiz o'chirish</td><td></td></tr></table>

<h3>2-qadam. Fayl kengaytmalari — "familiya"</h3>
<p>Fayl nomidagi nuqtadan keyingi qism faylning turini aytadi:</p>
<table><tr><td>.docx .xlsx .pptx</td><td>Word, Excel, PowerPoint</td></tr><tr><td>.txt</td><td>oddiy matn</td></tr><tr><td>.jpg .png .gif .bmp</td><td>rasm</td></tr><tr><td>.mp3 .wav</td><td>ovoz</td></tr><tr><td>.mp4 .avi</td><td>video</td></tr><tr><td>.zip .rar .7z</td><td>arxiv (siqilgan)</td></tr><tr><td>.exe</td><td>dastur — notanish bo'lsa ochmang!</td></tr><tr><td>.html .py .sb3</td><td>veb-sahifa, Python, Scratch</td></tr></table>
<p>Fayl yo'li: <code>C:\\Maktab\\9-sinf\\dars.docx</code> → disk <b>C:</b>, papkalar <b>Maktab\\9-sinf</b>, fayl <b>dars.docx</b>. Papkalar = <b>kataloglar</b>.</p>

<h3>3-qadam. Dasturlar turlari</h3>
<p><b>Tizimli</b> — operatsion tizim (Windows, Linux, macOS, Android), drayverlar. <b>Amaliy</b> — Word, brauzer, o'yinlar. <b>Dasturlash vositalari</b> — Python, kompilyator. Eski MS-DOS da <b>Command.com</b> — buyruqlar interpretatori.</p>

<h3>4-qadam. Xavfsizlik</h3>
<ul><li><b>Virus</b> — o'zini ko'paytiruvchi zararli dastur. Himoya: antivirus, yangilanishlar, notanish fayl ochmaslik.</li><li><b>Fishing</b> — "Bankingizdan" kelgan soxta xat yoki sayt orqali parol o'g'irlash. Manzilni doim tekshiring.</li><li><b>Ishonchli parol</b> — uzun, katta-kichik harf, raqam va belgi: Kd7#mQ2!vL9z.</li><li><b>Ikki bosqichli autentifikatsiya</b> — paroldan tashqari SMS kod.</li></ul>
<details class="chk"><summary>O'zingizni sinab ko'ring — 5 ta mashq</summary>
<ol><li>Oxirgi amalni bekor qilish?</li><li>.pptx qaysi dastur fayli?</li><li>C:\\Hujjat\\reja.xlsx — fayl nomi?</li><li>"Kartangiz bloklandi, havolaga kiring" degan SMS — nima?</li><li>PowerPoint da namoyishni boshlash?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>Ctrl + Z</b></li><li><b>PowerPoint</b></li><li><b>reja.xlsx</b></li><li><b>Fishing</b></li><li><b>F5</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>C — nusxa, X — qirqish, V — joylash, Z — bekor, S — saqlash.</li><li>.docx/.xlsx/.pptx, .zip — arxiv, .exe — dastur.</li><li>Fishing — soxta xat/sayt orqali parol o'g'irlash.</li></ol></div>` },

c: { m: 25, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> spraytning qayerda bo'lishini, o'zgaruvchi qiymatini va qanday shakl chizilishini hisoblaysiz.</div>
<p class="lead">Scratch — dastur bloklardan, xuddi LEGO kabi yig'iladigan muhit. 2026-yil bahorgi attestatsiyada Scratch bo'yicha savollar tushgani e'lon qilingan. Odatda "skript bajarilgach nima bo'ladi?" deb so'raladi.</p>
<div class="fact"><b>Bilasizmi?</b> Scratch AQShdagi MIT Media Lab da yaratilgan va bepul. Uning belgisi — sariq mushuk.</div>

<h3>1-qadam. Asosiy tushunchalar</h3>
<table><tr><td><b>Sprayt</b></td><td>aktyor — harakatlanadigan obyekt (mushuk va boshqalar)</td></tr><tr><td><b>Sahna</b></td><td>teatr sahnasi: 480 × 360, fonlari almashadi</td></tr><tr><td><b>Libos (kostyum)</b></td><td>aktyorning kiyimlari — almashtirib animatsiya qilinadi</td></tr><tr><td><b>Skript</b></td><td>bir-biriga ulangan bloklar — aktyorning ssenariysi</td></tr><tr><td><b>Fayl</b></td><td>.sb3</td></tr></table>

<h3>2-qadam. Koordinatalar — shaxmat taxtasi kabi</h3>
<pre>              y = 180
                 ↑
x = −240  ←  (0; 0)  →  x = 240
                 ↓
              y = −180</pre>
<p>O'ngga yursangiz <b>x ortadi</b>, yuqoriga — <b>y ortadi</b>. O'ng yuqori burchak (240; 180), chap pastki (−240; −180).</p>
<table><tr><th>Yo'nalish</th><td>0°</td><td>90°</td><td>180°</td><td>−90°</td></tr><tr><th>Qaraydi</th><td>yuqoriga</td><td>o'ngga</td><td>pastga</td><td>chapga</td></tr></table>
<div class="key"><b>Soat mili:</b> 0° — 12 da, 90° — 3 da, 180° — 6 da, −90° — 9 da. <b>O'ngga</b> burilsangiz yo'nalish <b>ortadi</b>, chapga — kamayadi.</div>
<div class="ex">(0; 0), yo'nalish 90°. "50 qadam yur" → (50; 0). "O'ngga 90° buril" → 180° (pastga). "30 qadam yur" → <b>(50; −30)</b>.</div>

<h3>3-qadam. Blok toifalari — rangi bo'yicha</h3>
<table><tr><td>Harakat — ko'k</td><td>qadam yur, buril, x/y ga o'tish, chetga yetsa qayt</td></tr><tr><td>Ko'rinish — binafsha</td><td>salom de, o'yla, libosni almashtir, o'lcham</td></tr><tr><td>Tovush — pushti</td><td>tovushni ijro et</td></tr><tr><td>Hodisalar — sariq</td><td><b>yashil bayroq bosilganda</b>, tugma bosilganda, xabar yuborish/olish</td></tr><tr><td>Boshqaruv — to'q sariq</td><td>kut, n marta takrorla, doimo, agar … u holda, klon</td></tr><tr><td>Sensorlar — och ko'k</td><td>… ga tegyaptimi, so'ra va kut, javob</td></tr><tr><td>Operatorlar — yashil</td><td>+ − * /, &lt; = &gt;, va/yoki/emas, tasodifiy son, birlashtir, mod</td></tr><tr><td>O'zgaruvchilar — to'q sariq</td><td>tenglash, o'zgartirish</td></tr></table>
<div class="trap"><b>Tuzoq:</b> "x ni 5 ga <b>tenglash</b>" — x = 5 bo'ladi. "x ni 5 ga <b>o'zgartirish</b>" — x ga 5 <b>qo'shiladi</b>.</div>

<h3>4-qadam. Sikllarni hisoblash</h3>
<div class="ex"><pre>x ni 0 ga tenglash
5 marta takrorlash
    x ni 3 ga o'zgartirish</pre>Har aylanishda +3, 5 marta → <b>x = 15</b>.</div>
<p>"Doimo" — cheksiz sikl. "1 dan 10 gacha tasodifiy son" — 1 ham, 10 ham chiqishi mumkin.</p>

<h3>5-qadam. Qalam bilan shakl chizish</h3>
<p>Muntazam n-burchak: <b>n marta</b> takrorla { qadam yur; <b>360 / n</b> gradusga buril }. Aylanib, boshlagan joyga qaytish uchun jami 360° burilish kerak.</p>
<table><tr><th>Shakl</th><td>uchburchak</td><td>kvadrat</td><td>beshburchak</td><td>oltiburchak</td></tr><tr><th>Burilish</th><td>120°</td><td>90°</td><td>72°</td><td>60°</td></tr></table>

<details class="chk"><summary>O'zingizni sinab ko'ring — 6 ta mashq</summary>
<ol><li>(0; 0), yo'nalish 90°, "100 qadam yur" → qayerda?</li><li>(10; 20), yo'nalish 0°, "50 qadam yur" → qayerda?</li><li>x = 10; "3 marta: x ni 5 ga o'zgartir" → x = ?</li><li>Beshburchak uchun burilish?</li><li>x = 3. "x ni 5 ga tenglash" va "x ni 5 ga o'zgartirish" natijalari?</li><li>Yo'nalish 90°, "chapga 90° buril" → qayerga qaraydi?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>(100; 0)</b></li><li><b>(10; 70)</b></li><li><b>25</b></li><li><b>72°</b></li><li><b>5 va 8</b></li><li><b>Yuqoriga (0°)</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>Sahna 480×360, markaz (0; 0), x: ±240, y: ±180.</li><li>0° yuqori, 90° o'ng, 180° past, −90° chap.</li><li>Tenglash — almashtiradi, o'zgartirish — qo'shadi.</li><li>n-burchak: n marta, 360/n gradus.</li></ol></div>` },

t: { m: 15, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> Sezar shifrini yechasiz, EHM avlodlari va mashhur olimlarni adashtirmaysiz.</div>
<h3>1-qadam. Shifrlash — maxfiy maktublar o'yini</h3>
<table><tr><td><b>Sezar shifri</b></td><td>har bir harf alifboda k ta (Sezarda 3 ta) oldinga suriladi. Ochish — orqaga surish.</td></tr><tr><td><b>Skital</b></td><td>lenta tayoqchaga o'ralib yoziladi — harflar o'zgarmaydi, <b>o'rni almashadi</b></td></tr><tr><td><b>Morze</b></td><td>nuqta va tire: SOS = · · · — — — · · ·</td></tr></table>
<pre>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
↓ 3 ga surish
D E F G H I J K L M N O P Q R S T U V W X Y Z A B C</pre>
<div class="ex">"KOD" → K→N, O→R, D→G → <b>NRG</b>. Alifbo oxirida boshiga qaytiladi: X → A, Y → B, Z → C.</div>
<p>ASCII — 8 bit, 256 belgi. Unicode — dunyoning barcha yozuvlari uchun. "Informatika" — fransuzcha <i>information + automatique</i>.</p>

<h3>2-qadam. Hisoblash texnikasi tarixi — kim nima qilgan</h3>
<table><tr><td><b>Blez Paskal</b></td><td>1642 — qo'shuvchi mashina "Paskalina"</td></tr><tr><td><b>G. Leybnits</b></td><td>ko'paytiruvchi mashina; ikkilik sanoq sistemasi</td></tr><tr><td><b>Charlz Bebbij</b></td><td>analitik mashina — dasturlanadigan kompyuter g'oyasi</td></tr><tr><td><b>Ada Lavleys</b></td><td>birinchi dasturchi</td></tr><tr><td><b>Jorj Bul</b></td><td>mantiq algebrasi</td></tr><tr><td><b>ENIAC</b></td><td>1946, AQSh — birinchi universal elektron hisoblash mashinalaridan</td></tr><tr><td><b>Jon fon Neyman</b></td><td>EHM qurish tamoyillari</td></tr></table>

<h3>3-qadam. EHM avlodlari — bitta jumla bilan</h3>
<table><tr><th>Avlod</th><th>Element bazasi</th></tr><tr><td>1</td><td><b>L</b>ampalar (elektron lampalar)</td></tr><tr><td>2</td><td><b>T</b>ranzistorlar</td></tr><tr><td>3</td><td><b>I</b>ntegral sxemalar</td></tr><tr><td>4</td><td><b>M</b>ikroprotsessorlar (katta integral sxemalar) — shaxsiy kompyuterlar</td></tr><tr><td>5</td><td>sun'iy intellekt, parallel hisoblash</td></tr></table>
<div class="key"><b>Eslab qolish:</b> "<b>L</b>ola <b>T</b>oshkentga <b>I</b>kki <b>M</b>arta keldi" → Lampa, Tranzistor, Integral sxema, Mikroprotsessor.</div>
<div class="trap"><b>Tuzoq:</b> "1-avlod tranzistorlarda" — noto'g'ri. 1-avlod — lampalar.</div>
<details class="chk"><summary>O'zingizni sinab ko'ring — 5 ta mashq</summary>
<ol><li>"DARS" ni Sezar (3) bilan shifrlang.</li><li>"VDORP" (3 ga surilgan) ni oching.</li><li>3-avlod EHM element bazasi?</li><li>Birinchi dasturchi kim?</li><li>Skital qaysi usulga kiradi?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>GDUV</b></li><li><b>SALOM</b></li><li><b>Integral sxemalar</b></li><li><b>Ada Lavleys</b></li><li><b>O'rin almashtirish</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>Sezar — surish, skital — o'rin almashtirish.</li><li>Avlodlar: lampa → tranzistor → integral sxema → mikroprotsessor.</li><li>Paskal — qo'shuvchi, Bebbij — analitik mashina, Ada — dasturchi, ENIAC — 1946.</li></ol></div>` },

k: { m: 30, h: `
<div class="goal"><b>Bu darsdan keyin siz:</b> pedagogika savollarini mantiq bilan yechasiz: Bloom darajasini, baholash turini va metodni vaziyatdan aniqlaysiz.</div>
<p class="lead">Bu bo'limda formula yo'q, lekin oltin qoida bor: to'g'ri javob deyarli har doim <b>o'quvchi markazda, faol, amaliy va adolatli</b> bo'lgan variant.</p>

<h3>1-qadam. Bloom taksonomiyasi — zinapoya</h3>
<p>Fikrlash darajalari pastdan yuqoriga ko'tariladi. Darajani topishning siri — topshiriqdagi <b>fe'lga</b> qarash:</p>
<table><tr><th>Pog'ona</th><th>Fe'llar</th><th>Informatikadan misol</th></tr>
<tr><td>6. <b>Yaratish</b></td><td>loyihalang, yarating, tuzing</td><td>O'z o'yiningizni yarating</td></tr>
<tr><td>5. Baholash</td><td>asoslang, isbotlang, tanlang</td><td>Qaysi algoritm samaraliroq — isbotlang</td></tr>
<tr><td>4. Tahlil</td><td>solishtiring, farqlang, ajrating</td><td>RAM va ROM ni solishtiring</td></tr>
<tr><td>3. Qo'llash</td><td>hisoblang, bajaring, yeching</td><td>37 ni ikkilikka o'tkazing</td></tr>
<tr><td>2. Tushunish</td><td>tushuntiring, misol keltiring</td><td>RAM nima uchun kerak?</td></tr>
<tr><td>1. <b>Eslash</b></td><td>sanang, ayting, ta'riflang</td><td>Kiritish qurilmalarini sanang</td></tr></table>

<h3>2-qadam. Baholash — shifokor o'xshatishi</h3>
<table><tr><th>Tur</th><th>Shifokorda</th><th>Maktabda</th></tr>
<tr><td><b>Diagnostik</b></td><td>davolashdan <b>oldin</b> tahlil</td><td>mavzu boshida: nimani biladi?</td></tr>
<tr><td><b>Formativ</b></td><td>davolash <b>jarayonida</b> kuzatish</td><td>dars davomida: tushundimi? (svetofor kartochkalar, savol-javob)</td></tr>
<tr><td><b>Summativ</b></td><td>davolash <b>oxirida</b> xulosa</td><td>chorak, bo'lim oxiri: BSB, ChSB</td></tr></table>
<p><b>Rubrika</b> — oldindan e'lon qilingan baholash mezonlari: o'quvchi nimaga qancha ball olishini biladi.</p>

<h3>3-qadam. Xalqaro tadqiqotlar — yosh va fan bo'yicha</h3>
<table><tr><td><b>PISA</b></td><td><b>15 yosh</b>; o'qish, matematika, tabiiy fanlar savodxonligi; OECD</td></tr><tr><td><b>TIMSS</b></td><td><b>4- va 8-sinf</b>; matematika va tabiiy fanlar; IEA</td></tr><tr><td><b>PIRLS</b></td><td><b>4-sinf</b>; o'qish savodxonligi; IEA</td></tr></table>
<div class="key"><b>Eslab qolish:</b> PIR<b>LS</b> — <b>L</b>iteracy (o'qish). TI<b>MSS</b> — <b>M</b>athematics and <b>S</b>cience <b>S</b>tudy.</div>

<h3>4-qadam. Olimlar</h3>
<table><tr><td><b>Y. A. Komenskiy</b></td><td>"Buyuk didaktika", sinf-dars tizimi</td></tr><tr><td><b>L. Vygotskiy</b></td><td>yaqin rivojlanish zonasi: yordam bilan bajara oladigan soha</td></tr><tr><td><b>J. Piaget</b></td><td>bola tafakkurining rivojlanish bosqichlari</td></tr><tr><td><b>B. Bloom</b></td><td>taksonomiya</td></tr><tr><td><b>J. Dyui</b></td><td>"amalda o'rganish"</td></tr></table>

<h3>5-qadam. Metodlar — qisqa ta'rif</h3>
<table><tr><td>Aqliy hujum</td><td>ko'p g'oya, <b>tanqidsiz</b>; tahlil keyin</td></tr><tr><td>Klaster</td><td>tushuncha atrofida g'oyalar tarmog'i</td></tr><tr><td>Venn diagrammasi</td><td>o'xshash va farqli tomonlar</td></tr><tr><td>Insert</td><td>matnni ✓ + − ? belgilari bilan faol o'qish</td></tr><tr><td>Teskari sinf</td><td>nazariya <b>uyda</b> (video), amaliyot <b>sinfda</b></td></tr><tr><td>Loyihaviy ta'lim</td><td>real muammo → mahsulot (masalan, maktab sayti)</td></tr><tr><td>Differensial ta'lim</td><td>darajaga qarab turli topshiriqlar</td></tr><tr><td>Inklyuziv ta'lim</td><td>alohida ehtiyojli bolalar umumiy sinfda</td></tr><tr><td>STEAM</td><td>Science, Technology, Engineering, <b>Art</b>, Mathematics</td></tr><tr><td>Kompetensiyaviy yondashuv</td><td>bilimni <b>amalda qo'llay olish</b></td></tr></table>
<p>Dars maqsadi <b>SMART</b>: aniq, o'lchanadigan, erishiladigan, dolzarb, muddatli. "O'quvchilar sanoq sistemasini biladi" — SMART emas; "Dars oxirida 10 ta sonni xatosiz ikkilikka o'tkazadi" — SMART. Dars oxirida <b>refleksiya</b>: "Nimani o'rgandim? Qayerda qiynaldim?"</p>
<p><b>Me'yoriy asos:</b> "Ta'lim to'g'risida"gi Qonun — 2020-yil 23-sentabr, O'RQ-637. Pedagog kasb standarti va attestatsiya nizomini <b>lex.uz</b> dan o'qing.</p>
<div class="key"><b>Test strategiyasi:</b> "faqat", "har doim", "hech qachon", "jazolash", "yodlatish" so'zlari bor variant odatda noto'g'ri.</div>

<details class="chk"><summary>O'zingizni sinab ko'ring — 7 ta vaziyat</summary>
<ol><li>Mavzu boshida 5 savollik so'rovnoma — nimani bilishini aniqlash uchun. Bu qaysi baholash?</li><li>Chorak oxiridagi nazorat ishi?</li><li>Dars davomida "svetofor" kartochkalari bilan tushunganini ko'rsatish?</li><li>"Python'da o'z o'yiningizni yarating" — Bloom darajasi?</li><li>"RAM va ROM farqini solishtiring" — darajasi?</li><li>15 yoshlilar, OECD — qaysi tadqiqot?</li><li>Uyda video ko'riladi, sinfda masala yechiladi — qaysi model?</li></ol>
<details class="ans"><summary>Javoblar</summary><ol><li><b>Diagnostik</b></li><li><b>Summativ</b></li><li><b>Formativ</b></li><li><b>Yaratish</b></li><li><b>Tahlil</b></li><li><b>PISA</b></li><li><b>Teskari sinf</b></li></ol></details></details>
<div class="sum"><b>Konspektga yozing:</b><ol><li>Bloom: eslash → tushunish → qo'llash → tahlil → baholash → yaratish. Fe'lga qarang.</li><li>Diagnostik — oldin, formativ — jarayonda, summativ — oxirida.</li><li>PISA 15 yosh; TIMSS mat+fan; PIRLS o'qish.</li><li>Vygotskiy — yaqin rivojlanish zonasi; Komenskiy — sinf-dars tizimi.</li></ol></div>` }
};

/* Bosh sahifa: kun so'zi */
(() => {
  const { $ } = Z;
  const W = [
    ['curious', 'qiziquvchan', 'She is curious about everything.'],
    ['brave', 'jasur', 'It was brave of you to speak first.'],
    ['improve', 'yaxshilamoq', 'Practice every day to improve your English.'],
    ['journey', 'safar', 'The journey to Samarkand took four hours.'],
    ['confident', 'o‘ziga ishongan', 'He felt confident before the exam.'],
    ['opportunity', 'imkoniyat', 'This course is a great opportunity.'],
    ['achieve', 'erishmoq', 'You can achieve your goal step by step.'],
    ['fluent', 'ravon', 'She became fluent after two years.'],
    ['challenge', 'qiyinchilik', 'Learning a language is a fun challenge.'],
    ['explore', 'kashf qilmoq', 'Let’s explore new words together.']
  ];
  // kunga qarab boshlanadi, "Keyingi so'z" bilan aylanadi
  let i = Math.floor(Date.now() / 864e5) % W.length;
  const show = () => {
    const [w, uz, ex] = W[i];
    $('#wotd-word').textContent = w; $('#wotd-uz').textContent = uz; $('#wotd-ex').textContent = `“${ex}”`;
  };
  $('#wotd-say').addEventListener('click', () => Z.speak(`${W[i][0]}. ${W[i][2]}`));
  $('#wotd-next').addEventListener('click', () => { i = (i + 1) % W.length; show(); });
  show();
})();

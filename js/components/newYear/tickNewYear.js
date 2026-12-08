// Updates the New Year countdown once. Returns false when there is nothing left to tick.
export function tickNewYear(el) {
  const now = new Date();
  const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const ms = new Date(year, 0, 1) - now;
  const q = k => el.querySelector(`[data-ny="${k}"]`);

  if (ms <= 0) {
    q('clock').hidden = true;
    q('kicker').textContent = `Welcome to ${year}`;
    q('note').textContent = 'Wishing you a great year and a passing score on every exam.';
    return false;
  }

  const xmas = now.getMonth() === 11 && now.getDate() <= 25;
  q('kicker').textContent = xmas ? 'Merry Christmas from QuizBuffet' : 'From all of us at QuizBuffet';

  const s = Math.floor(ms / 1000);
  const pad = n => String(n).padStart(2, '0');
  q('d').textContent = pad(Math.floor(s / 86400));
  q('h').textContent = pad(Math.floor(s / 3600) % 24);
  q('m').textContent = pad(Math.floor(s / 60) % 60);
  q('s').textContent = pad(s % 60);
  return true;
}

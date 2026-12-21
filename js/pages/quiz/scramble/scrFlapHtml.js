// A split-flap score counter: the score as at least four digits, each on its own charcoal card
// with a split line. Digits that changed since `prev` get .scr-flip (a flap turn, motion only).
// aria-hidden; the caller gives the readable score. Returns HTML.
export function scrFlapHtml(n, prev = n, cls = '') {
  const now = String(Math.max(0, n)).padStart(4, '0');
  const was = String(Math.max(0, prev)).padStart(now.length, '0');
  return `<span class="scr-flaps${cls ? ` ${cls}` : ''}" aria-hidden="true">${[...now].map((d, i) => `<span class="scr-flap${d !== was[i] ? ' scr-flip' : ''}">${d}</span>`).join('')}</span>`;
}

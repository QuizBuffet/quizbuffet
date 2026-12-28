import { blackHoleEl } from './blackHoleEl.js';

// The black hole shown the moment the arriving page opens, before its sections are measured
// (pageSettled.js), so the wait reads as the hole spinning, not a frozen black screen.
export function showHole(ms) {
  const hole = blackHoleEl();
  document.documentElement.appendChild(hole);
  const a = hole.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: 'forwards' });
  a.id = 'bh';
  return hole;
}

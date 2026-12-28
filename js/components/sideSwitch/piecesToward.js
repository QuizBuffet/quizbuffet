import { pickPieces } from './pickPieces.js';

// The on-screen sections with the offset from each one's centre to the point (x, y) and
// its own CSS transform (base), nearest first.
export function piecesToward(x, y) {
  return pickPieces().map(el => {
    const r = el.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
    return { el, dx, dy, d: Math.hypot(dx, dy), base: getComputedStyle(el).transform };
  }).sort((a, b) => a.d - b.d);
}

import { backdrop, restoreBackdrop } from './backdrop.js';

// The reverse of darkenBehind on arrival: the backdrop starts black and fades to the page's own
// colours while the sections build out, so nothing flashes white; then the page gets its own
// backgrounds back.
export function lightenBehind(pieces, duration) {
  const layer = backdrop(pieces, false);
  const a = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration, fill: 'forwards', easing: 'ease-in' });
  a.id = 'bh';
  a.finished.then(restoreBackdrop, restoreBackdrop);
}

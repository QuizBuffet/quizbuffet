import { backdrop } from './backdrop.js';

// While the sections are swallowed, the backdrop under them fades to black (backdrop.js).
// unswallow.js restores it.
export function darkenBehind(pieces, duration) {
  const layer = backdrop(pieces, true);
  layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration, fill: 'forwards', easing: 'linear' }).id = 'bh';
}

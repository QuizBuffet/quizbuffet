import { behindOf } from './behindOf.js';

// While the sections are swallowed, the page backdrop (<html>) fades to black and every wrapper
// in front of it turns see-through, so one even black takes each section's place (fading each
// wrapper on its own showed darker blocks where they overlap). unswallow.js cancels it.
export const BLACK = '#04050a';
export const CLEAR = { backgroundColor: 'transparent', backgroundImage: 'none' };

export function darkenBehind(pieces, duration) {
  const html = document.documentElement;
  for (const el of behindOf(pieces)) {
    const to = el === html ? { backgroundColor: BLACK, backgroundImage: 'none' } : CLEAR;
    el.animate([{}, to], { duration, fill: 'forwards', easing: 'linear' }).id = 'bh';
  }
}

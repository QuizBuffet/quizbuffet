import { behindOf } from './behindOf.js';
import { BLACK, CLEAR } from './darkenBehind.js';

// The reverse of darkenBehind on arrival: the backdrop starts black and the wrappers see-through,
// and both fade to the page's own colours while the sections build out, so nothing flashes white.
export function lightenBehind(pieces, duration) {
  const html = document.documentElement;
  for (const el of behindOf(pieces)) {
    const from = el === html ? { backgroundColor: BLACK, backgroundImage: 'none' } : CLEAR;
    el.animate([from, {}], { duration, easing: 'ease-in' }).id = 'bh';
  }
}

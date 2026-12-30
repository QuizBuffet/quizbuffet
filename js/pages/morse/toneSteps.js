// The beeps of one or more characters as [start, length] pairs in dot units: a dot 1, a dash 3,
// 1 unit of silence inside a character, 3 between characters, 7 between words (a ' ' in the
// list). playCode turns them into sound; the build checks them against the recommendation.
import { MORSE } from '../../data/morse.js';

export function toneSteps(codes) {
  const out = [];
  let at = 0, prev = '';
  for (const code of codes) {
    if (code === ' ') { if (prev === 'c') at += MORSE.GAP_WORD; prev = 's'; continue; }
    if (prev === 'c') at += MORSE.GAP_LETTER;
    [...code].forEach((s, i) => {
      if (i > 0) at += MORSE.GAP_SIGNAL;
      const len = s === '-' ? MORSE.DASH : 1;
      out.push([at, len]);
      at += len;
    });
    prev = 'c';
  }
  return out;
}

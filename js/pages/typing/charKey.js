// The key that types a character on a keyboard layout ('qwerty' or 'azerty'): { k: the key's
// unshifted character ('space' and 'enter' for those keys), shift: true when Shift is held,
// alt: true when AltGr is held, finger; for an accent typed with a dead key, k/shift are the
// dead key's, `dead` its character and `then` the letter to press after it }. null for a character the layout does not have.
import { TYPING_LAYOUTS } from '../../data/typingKeys.js';

const maps = {};

function build(kb) {
  const { rows, alt, dead } = TYPING_LAYOUTS[kb];
  const map = new Map([[' ', { k: 'space', shift: false, alt: false, finger: 'th' }], ['\n', { k: 'enter', shift: false, alt: false, finger: 'rp' }]]);
  for (const row of rows) {
    for (const [low, up, finger] of row) {
      map.set(low, { k: low, shift: false, alt: false, finger });
      if (up) map.set(up, { k: low, shift: true, alt: false, finger });
    }
  }
  for (const [ch, low] of Object.entries(alt)) map.set(ch, { k: low, shift: false, alt: true, finger: map.get(low).finger });
  for (const [ch, pair] of Object.entries(dead)) map.set(ch, { ...map.get(pair[0]), dead: pair[0], then: pair[1] });
  return map;
}

export function charKey(ch, kb = 'qwerty') {
  return (maps[kb] || (maps[kb] = build(kb))).get(ch) || null;
}

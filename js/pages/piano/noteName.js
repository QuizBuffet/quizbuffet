// A note's name in the visitor's language: English letters, do re mi in French and Spanish, H for
// B (and B for B flat) in German (pn.n.<letter>[s|b] keys).
import { t } from '../../i18n/t.js';
import { pitch } from './pitch.js';

export function noteName(name) {
  const p = pitch(name);
  return t(`pn.n.${p.letter}${p.acc > 0 ? 's' : p.acc < 0 ? 'b' : ''}`);
}

// The International Morse code of one written character (a letter, figure or punctuation mark of
// MORSE.CODE / MORSE.PUNCT), or '' when it has none.
import { MORSE } from '../../data/morse.js';

export function charCode(ch) {
  const up = String(ch).toUpperCase();
  if (MORSE.CODE[up]) return MORSE.CODE[up];
  const p = MORSE.PUNCT.find(x => x[0] === ch);
  return p ? p[1] : '';
}

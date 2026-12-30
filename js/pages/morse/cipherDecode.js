// The way back: deciphers the capitals cipherEncode made into the lower-case word. The build
// checks cipherDecode(cipherEncode(w)) === w for every word and key, so a question can only ask
// for a word that really comes back out.
import { railRows } from './railRows.js';

const A = 97;
const shift = (c, n) => String.fromCharCode(((c.charCodeAt(0) - A + n) % 26 + 26) % 26 + A);

export function cipherDecode(type, key, text) {
  const w = [...text.toLowerCase()];
  if (type === 'caesar') return w.map(c => shift(c, -key)).join('');
  if (type === 'atbash') return w.map(c => String.fromCharCode(25 - (c.charCodeAt(0) - A) + A)).join('');
  if (type === 'vigenere') return w.map((c, i) => shift(c, -(key.toLowerCase().charCodeAt(i % key.length) - A))).join('');
  const rows = railRows(w.length, key);
  const rails = [];
  let p = 0;
  for (const n of rows) { rails.push(w.slice(p, p + n)); p += n; }
  const out = [];
  let r = 0, d = 1;
  for (let i = 0; i < w.length; i++) {
    out.push(rails[r].shift());
    if (key > 1) { if (r === 0) d = 1; else if (r === key - 1) d = -1; r += d; }
  }
  return out.join('');
}

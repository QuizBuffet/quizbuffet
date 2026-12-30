// The questions of one round: read (a code to name, four characters to pick from), tap (a
// character to send) or cipher (a word to decode; type is one cipher or 'mix').
import { MORSE } from '../../data/morse.js';
import { charCode } from './charCode.js';
import { poolUpTo } from './poolUpTo.js';
import { pickChars } from './pickChars.js';
import { makeCipherQ } from './makeCipherQ.js';
import { shuffle } from './shuffle.js';

export function makeRound(mode, g, type, rand = Math.random) {
  const n = MORSE.ROUND;
  if (mode === 'cipher') {
    const used = new Set();
    const types = type === 'mix' ? shuffle(Array.from({ length: n }, (_, i) => MORSE.CIPHERS[i % 4]), rand) : Array(n).fill(type);
    return types.map(ty => { const q = makeCipherQ(ty, used, rand); used.add(q.ans); return q; });
  }
  const pool = poolUpTo(g);
  return pickChars(g, n, rand).map(ch => {
    const code = charCode(ch);
    if (mode === 'tap') return { kind: 'tap', ch, code, ans: code, id: ch };
    const others = shuffle(pool.filter(c => c !== ch), rand).slice(0, 3);
    return { kind: 'read', ch, code, ans: ch, choices: shuffle([ch, ...others], rand), id: ch };
  });
}

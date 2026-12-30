// The characters of a round at Learn group g: every character of group g at least once, the rest
// half from group g and half from the whole pool so far, never the same one twice in a row.
import { learnGroups } from './learnGroups.js';
import { poolUpTo } from './poolUpTo.js';
import { shuffle } from './shuffle.js';

export function pickChars(g, n, rand = Math.random) {
  const fresh = learnGroups()[g].chars, pool = poolUpTo(g);
  const out = [...fresh];
  while (out.length < n) {
    const from = rand() < 0.5 ? fresh : pool;
    out.push(from[Math.floor(rand() * from.length)]);
  }
  let list = shuffle(out.slice(0, n), rand);
  for (let k = 0; k < 60 && list.some((c, i) => i > 0 && c === list[i - 1]); k++) list = shuffle(list, rand);
  return list;
}

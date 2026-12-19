// Tile order for one term: a shuffle of its letters that never spells the term itself or any
// other term of the test with the same letters (forbidden: folded letter strings), keeping the
// try with the fewest letters left in their own place. Returns indexes into the term's letters.
import { foldLetter } from './foldLetter.js';

export function scrambleOrder(letters, forbidden = new Set()) {
  const n = letters.length;
  const spell = order => foldLetter(order.map(i => letters[i]).join(''));
  const own = foldLetter(letters.join(''));
  let best = null;
  let bestFixed = n + 1;
  for (let tries = 0; tries < 40 && bestFixed > 0; tries++) {
    const order = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const word = spell(order);
    if (word === own || forbidden.has(word)) continue;
    const fixed = order.filter((v, i) => foldLetter(letters[v]) === foldLetter(letters[i])).length;
    if (fixed < bestFixed) { best = order; bestFixed = fixed; }
  }
  return best || [...Array(n).keys()].reverse();
}

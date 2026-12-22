// Four shuffled choices: the answer plus three different, non-empty candidates (in the order
// given), then values from `more()` until there are four. Never repeats the answer.
import { shuffle } from './shuffle.js';

export function fillChoices(answer, candidates, more) {
  const out = [answer];
  const add = c => { if (c != null && c !== '' && !out.includes(c)) out.push(c); };
  for (const c of candidates) { if (out.length < 4) add(c); }
  for (let i = 0; out.length < 4 && i < 200; i++) add(more());
  return shuffle(out);
}

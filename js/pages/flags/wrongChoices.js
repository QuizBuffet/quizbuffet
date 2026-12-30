// Three wrong choices for a flag: look-alikes first (FQ.LOOKALIKE), then flags of the same
// region, then any flag, so Chad meets Romania and Indonesia meets Monaco where they can.
import { FQ } from '../../data/flags.js';
import { WORLD_FLAGS } from '../../data/worldFlags.js';
import { shuffle } from './shuffle.js';

const REGION = Object.fromEntries(WORLD_FLAGS.map(([c, r]) => [c, r]));
const ALL = WORLD_FLAGS.map(f => f[0]);

export function wrongChoices(code, rand = Math.random) {
  const out = [];
  const add = list => { for (const c of shuffle(list, rand)) if (out.length < 3 && c !== code && REGION[c] && !out.includes(c)) out.push(c); };
  add(FQ.LOOKALIKE.find(g => g.includes(code)) || []);
  add(ALL.filter(c => REGION[c] === REGION[code]));
  add(ALL);
  return out;
}

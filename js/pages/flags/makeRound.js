// A round: FQ.ROUND flags of the region, none twice, each with four choices in a random order.
import { FQ } from '../../data/flags.js';
import { poolFor } from './poolFor.js';
import { shuffle } from './shuffle.js';
import { wrongChoices } from './wrongChoices.js';

export function makeRound(mode, region, rand = Math.random) {
  const items = shuffle(poolFor(region), rand).slice(0, FQ.ROUND).map(c => ({ c, ch: shuffle([c, ...wrongChoices(c, rand)], rand) }));
  return { mode, region, items, i: 0, got: [], last: null };
}

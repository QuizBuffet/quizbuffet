// A warm-up set of five questions (Other Side hub) from a text seed: the build draws set 1 into
// the page and the page script draws the same set 1, so nothing changes when the script starts;
// "Try 5 more" draws set 2, 3 and so on.
import { seededRandom } from '../daily/seededRandom.js';
import { warmQuestion } from './warmQuestion.js';

export const WARM_KINDS = ['pct', 'tip', 'split', 'off', 'pct'];

export function warmSet(n) {
  const rand = seededRandom(`os-warm-${n}`);
  return WARM_KINDS.map(k => warmQuestion(rand, k));
}

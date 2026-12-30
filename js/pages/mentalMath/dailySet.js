// Today's Daily 10, the same for everyone on this US Eastern date (etDay): ten fresh problems from a generator
// seeded with the date, easiest first (2 of level 1, 3 of level 2, 3 of level 3, 2 of level 4).
import { seededRandom } from '../daily/seededRandom.js';
import { genProblem } from './genProblem.js';

const PLAN = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4];
export function dailySet(day) {
  const rand = seededRandom(`mental-math-${day}`);
  return PLAN.map((lv, i) => ({ ...genProblem(lv, rand), key: `d${i}` }));
}

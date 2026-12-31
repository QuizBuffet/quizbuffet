// The last plus or minus of a problem's own trick: split, on its own lines when there is
// room for them, else on one line.
import { addSteps } from './addSteps.js';
import { subSteps } from './subSteps.js';

const MAX = 5, M = '\u2212';

export function closeSum(steps, a, op, b, unit = '') {
  const v = op === '+' ? a + b : a - b, one = [`${a} ${op === '+' ? '+' : M} ${b} = ${v}`];
  const more = Math.max(a, b) <= 20 ? one : op === '+' ? addSteps(a, b) : subSteps(a, b);
  const all = [...steps, ...(steps.length + more.length <= MAX ? more : [more.join(', ')])];
  if (unit) all[all.length - 1] += ` ${unit}`;
  return all;
}

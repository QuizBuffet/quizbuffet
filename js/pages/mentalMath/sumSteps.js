// a + b in the head, negatives too: { key, steps } (addSteps.js, subSteps.js). A negative is worked out
// without the sign, then a last line fixes the sign (24 - 36: 36 - 24 = 12, the bigger number is taken
// away, so -12). full: the whole problem, always split; without it an easy sum stays one line. plain:
// the same steps on one line, for a long problem. key null means the line needs no trick.
import { addSteps } from './addSteps.js';
import { signed } from './signed.js';
import { subSteps } from './subSteps.js';

const M = '\u2212';

export function sumSteps(a, b, full, plain) {
  const p = Math.abs(a), q = Math.abs(b), v = a + b;
  const line = `${signed(a)} ${b < 0 ? M : '+'} ${signed(q)} = ${signed(v)}`;
  if (plain && p && q) {
    return { key: null, steps: [sumSteps(a, b, full).steps.join(', ')] };
  }
  if (!p || !q) return { key: null, steps: [line] };
  const small = p <= 20 && q <= 20;
  // a difference with nothing to borrow is one line inside a longer trick
  const less = (x, y) => (small || (x < 100 && x % 10 >= y % 10) ? [`${x} ${M} ${y} = ${x - y}`] : subSteps(x, y));
  if (a > 0 && v >= 0) {
    if (!full && small && (b < 0 || v <= 20)) return { key: null, steps: [line] };
    const steps = b > 0 ? addSteps(a, b) : subSteps(a, q);
    const key = steps.length < 2 ? null : q < 10 || (b > 0 && p < 10) ? (b > 0 ? 'ten' : 'down') : new RegExp(b > 0 ? `${M} [12] =` : '\\+ [12] =').test(steps.at(-1)) && steps.length === 2 ? 'round' : 'tens';
    return { key, steps };
  }
  if (a > 0) return { key: 'flip', steps: [...less(q, p), `the bigger number is taken away, so ${signed(v)}`] };
  if (b < 0) return { key: 'flip', steps: [...(small ? [`${p} + ${q} = ${p + q}`] : addSteps(p, q)), `both are taken away, so ${signed(v)}`] };
  if (v < 0) return { key: 'flip', steps: [...less(p, q), `the bigger number is negative, so ${signed(v)}`] };
  return { key: 'flip', steps: [`${signed(a)} + ${q} = ${q} ${M} ${p}`, ...less(q, p)] };
}

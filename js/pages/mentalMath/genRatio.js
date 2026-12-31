// Ratio and sharing, as in Ray's lessons LX to LXIII (part of level 10): the ratio of two numbers, a number
// divided in a ratio, and partnership. The trick counts the parts first, then finds one part.
import { divLine } from './divLine.js';
import { mulLine } from './mulLine.js';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function genRatio(int, pick, k) {
  const a = int(1, 7), b = int(a + 1, 9), one = int(2, 8 + 3 * k), all = (a + b) * one, big = int(0, 1), mine = big ? b : a;
  if (gcd(a, b) > 1) return null;
  const share = [divLine(all, a + b), ...(mine > 1 ? [mulLine(mine, one)] : [])], x = `${all}/(${a}+${b})${mine > 1 ? `*${mine}` : ''}`;
  return pick([
    () => { const d = int(2, 12), r = int(2, 10 + 2 * k); return [`What is the ratio of ${d * r} to ${d}?`, `${d * r}/${d}`, '', { key: 'steps', steps: [`${d * r} to ${d} means ${d * r} \u00f7 ${d}`, divLine(d * r, d)] }]; },
    () => [`Divide ${all} into two parts in the ratio of ${a} to ${b}. What is the ${big ? 'larger' : 'smaller'} part?`, x, '', { key: 'ratio', steps: [`${a} + ${b} = ${a + b} parts`, ...share] }],
    () => { const u = 10 * int(1, 9); return [`Ann puts $${a * u} and Ben $${b * u} into a business. They gain $${all}. What is ${big ? 'Ben' : 'Ann'}'s share?`, x, 'dollars', { key: 'ratio', steps: [`$${a * u} to $${b * u} is ${a} to ${b}`, `${a} + ${b} = ${a + b} parts`, ...share] }]; },
  ])();
}

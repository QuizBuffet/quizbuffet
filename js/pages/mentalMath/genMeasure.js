// Level 9, money and measures, as in Ray's lessons XLVII to LII (United States money, dry and liquid
// measure, weight, length, time). A unit few people still use says in the question how many make the
// next one. k grows the numbers past 13.
// The trick is the book's: "In 1 qt. there are 2 pt.; then, in 3 qt. there are 3 times 2 pt. = 6 pt.;
// 6 pt. + 1 pt. = 7 pt.", and back again "as many quarts as 2 is contained times in" the pints.
import { closeSum } from './closeSum.js';
import { divLine } from './divLine.js';
import { mulLine } from './mulLine.js';

// [how many small ones, small, big (more than one), big (one), old, group]
const UNITS = [
  [12, 'inches', 'feet', 'foot', 0, 'length'], [3, 'feet', 'yards', 'yard', 0, 'length'], [16, 'ounces', 'pounds', 'pound', 0, 'weight'], [4, 'quarts', 'gallons', 'gallon', 0, 'weight'],
  [2, 'pints', 'quarts', 'quart', 0, 'weight'], [60, 'minutes', 'hours', 'hour', 0, 'time'], [60, 'seconds', 'minutes', 'minute', 0, 'time'], [24, 'hours', 'days', 'day', 0, 'time'], [7, 'days', 'weeks', 'week', 0, 'time'],
  [12, 'months', 'years', 'year', 0, 'time'], [12, 'eggs', 'dozen', 'dozen', 0, 'count'], [10, 'dimes', 'dollars', 'dollar', 0, 'money'],
  [4, 'pecks', 'bushels', 'bushel', 1, 'weight'], [8, 'quarts', 'pecks', 'peck', 1, 'weight'], [4, 'gills', 'pints', 'pint', 1, 'weight'], [16, 'drams', 'ounces', 'ounce', 1, 'weight'],
  [100, 'pounds', 'hundredweight', 'hundredweight', 1, 'weight'], [20, 'hundredweight', 'tons', 'ton', 1, 'weight'], [40, 'rods', 'furlongs', 'furlong', 1, 'length'], [8, 'furlongs', 'miles', 'mile', 1, 'length'],
  [10, 'mills', 'cents', 'cent', 1, 'money'], [10, 'dollars', 'eagles', 'eagle', 1, 'money'],
];

// group: only money, length, weight (and liquid) or time, 'change' for making change, 'all' for any of them, with small
// numbers (levels 55 to 60).
export function genMeasure(int, pick, k, group) {
  const [f, s, bs, b1, old] = pick(UNITS.some(r => r[5] === group) ? UNITS.filter(r => r[5] === group) : UNITS);
  const n = int(2, group ? (f > 12 && f % 10 ? 5 : 9) : Math.min(f > 12 ? 19 : 60, 9 + 2 * (k - 1)));
  const one = `1 ${b1} = ${f} ${s}`, key = 'one1', q = old ? ` (${one})` : '', all = n * f;
  const into = () => [`How many ${s} in ${n} ${bs}?${q}`, `${n}*${f}`, s, { key, steps: [one, mulLine(n, f)] }];
  const back = () => [`${all} ${s} are how many ${bs}?${q}`, `${all}/${f}`, bs, { key, steps: [one, divLine(all, f)] }];
  const more = () => { const e = int(1, f - 1); return s === 'eggs' ? null : [`How many ${s} are ${n} ${bs} and ${e} more?${q}`, `${n}*${f}+${e}`, s, { key, steps: closeSum([one, mulLine(n, f)], all, '+', e) }]; };
  const change = () => { const d = group ? 1 : int(1, 4 + k), c = int(5, 95); return [`You pay $${d} for something that costs ${c} cents. How many cents do you get back?`, `${d * 100}-${c}`, 'cents', { key, steps: closeSum([`$${d} = ${d * 100} cents`], d * 100, '-', c) }]; };
  const coins = () => {
    const a = int(2, group ? 3 : 7), b = int(1, group ? 4 : 9), qs = a > 4 ? `4 quarters = 100 and ${a - 4} quarter${a > 5 ? 's' : ''} = ${25 * (a - 4)}, so ${a} quarters = ${25 * a}` : `${a} quarters = ${25 * a}`;
    return [`How many cents are ${a} quarters and ${b} dime${b > 1 ? 's' : ''}?`, `${a}*25+${b}*10`, 'cents', { key: 'steps', steps: closeSum([qs, `${b} dime${b > 1 ? 's' : ''} = ${10 * b}`], 25 * a, '+', 10 * b) }];
  };
  if (group === 'change') return change();
  return pick([into, into, back, back, more, more, ...(!group || group === 'all' ? [change, coins] : group === 'money' ? [coins, coins] : [])])();
}

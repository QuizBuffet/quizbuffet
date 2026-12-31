// Level 8, fractions, as in Ray's lessons XX to XLIII: parts in whole ones, a part of a number, the
// whole from a part, mixed numbers, lowest terms, the same denominator, adding, taking away, times and
// divide. Every question asks for a whole number. k grows the numbers past level 13.
// Each returns [question, expression, unit, { key, steps }]. The tricks are the book's own analysis
// (owner 2026-12-30: "use the book tricks"): "In 1 apple there are 2 halves, and in 2 apples there are 2
// times 2 halves"; "1/3 of 9 is 3; then, 2/3 of 9 are 2 times 3"; "1/8 of the cost is 1/9 of $45 = $5, and
// the cost is 8 times $5". Hard steps are broken down on their line (mulLine.js, divLine.js).
import { closeSum } from './closeSum.js';
import { divLine } from './divLine.js';
import { mulLine } from './mulLine.js';

const PARTS = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 9: 'ninths', 10: 'tenths', 12: 'twelfths', 14: 'fourteenths', 15: 'fifteenths', 16: 'sixteenths', 18: 'eighteenths', 20: 'twentieths', 24: 'twenty-fourths', 28: 'twenty-eighths', 30: 'thirtieths', 36: 'thirty-sixths', 40: 'fortieths' };
const X = '\u00d7', M = '\u2212';
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// want: only these kinds; ds: only these bottom numbers; count: 'one' part or 'many' (the easy levels).
export function genFraction(int, pick, k, want, ds, count) {
  const d = ds ? pick(ds) : int(2, 9), n = count === 'one' ? 1 : int(count === 'many' ? 2 : 1, d - 1), m = int(2, 12 + 3 * (k - 1)), w = d * m;
  if (gcd(n, d) > 1) return null;
  // "1/8 of 264: 240 ÷ 8 = 30 and 24 ÷ 8 = 3, so 264 ÷ 8 = 33"
  const part1 = `1/${d} of ${w}: ${divLine(w, d)}`;
  const kinds = {
    partOf: () => [`What is ${n}/${d} of ${w}?`, n === 1 ? `${w}/${d}` : `${w}/${d}*${n}`, '', { key: 'part', steps: n === 1 ? [part1] : [part1, `${n}/${d} of ${w}: ${mulLine(n, m)}`] }],
    inWhole: () => [`How many ${PARTS[d]} in ${m}?`, `${m}*${d}`, '', { key: 'one', steps: [`1 = ${d} ${PARTS[d]}`, mulLine(m, d)] }],
    inMixed: () => [`How many ${PARTS[d]} in ${m} and ${n}/${d}?`, `${m}*${d}+${n}`, '', { key: 'one', steps: closeSum([`1 = ${d} ${PARTS[d]}`, mulLine(m, d)], w, '+', n) }],
    whole: () => [`${n * m} is ${n}/${d} of what number?`, n === 1 ? `${m}*${d}` : `${n * m}/${n}*${d}`, '', { key: 'part', steps: [n === 1 ? `1/${d} is ${m}` : `1/${d} is: ${divLine(n * m, n)}`, `${d}/${d} is: ${mulLine(d, m)}`] }],
    halfMore: () => (d % 2 || d < 4 ? null : [`What is 1/2 of ${w}, and 1/${d} of ${w} more?`, `${w}/2+${w}/${d}`, '', { key: 'part', steps: closeSum([`1/2 of ${w}: ${divLine(w, 2)}`, part1], w / 2, '+', m) }]),
    // lowest terms, and the other way
    lowest: () => { const j = int(2, 6); return !PARTS[d * j] ? null : [`${n * j}/${d * j} in its lowest terms is how many ${PARTS[d]}?`, `${n * j}/${j}`, '', { key: 'part', steps: [`${j} goes into ${n * j} and ${d * j}`, `${n * j} \u00f7 ${j} = ${n} and ${d * j} \u00f7 ${j} = ${d}`] }]; },
    higher: () => { const j = int(2, 6); return !PARTS[d * j] ? null : [`${n}/${d} is how many ${PARTS[d * j]}?`, n === 1 ? `${d * j}/${d}` : `${d * j}/${d}*${n}`, '', { key: 'part', steps: [`${d * j} \u00f7 ${d} = ${j}, so 1/${d} = ${j}/${d * j}`, ...(n > 1 ? [`${n} ${X} ${j} = ${n * j}`] : [])] }]; },
    // unlike parts: the same denominator first
    unlike: () => {
      const e = int(2, 9), r = int(1, e - 1), L = d * e / gcd(d, e), a = n * L / d, b = r * L / e, plus = int(0, 1);
      if (e === d || gcd(r, e) > 1 || !PARTS[L] || (!plus && a < b)) return null;
      return [`${n}/${d} ${plus ? 'and' : 'less'} ${r}/${e} ${plus ? 'are' : 'is'} how many ${PARTS[L]}?`, `${L}/${d}*${n}${plus ? '+' : '-'}${L}/${e}*${r}`, '', { key: 'same', steps: [`${n}/${d} = ${a}/${L}`, `${r}/${e} = ${b}/${L}`, `${a} ${plus ? '+' : M} ${b} = ${plus ? a + b : a - b}`] }];
    },
    // times and divide
    times: () => (n < 2 ? null : [`How much is ${w} times ${n}/${d}?`, `${w}*${n}/${d}`, '', { key: 'part', steps: [`${w} times 1/${d}: ${divLine(w, d)}`, mulLine(n, m)] }]),
    contained: () => (n < 2 ? null : [`How many times is ${n}/${d} contained in ${n * m}?`, `${n * m}*${d}/${n}`, '', { key: 'one', steps: [`${n * m} \u00f7 ${n} = ${m}, so ${n}/${d} goes in ${m} ${X} ${d} times`, mulLine(m, d)] }]),
    mixedTimes: () => [`${d} times ${m} and ${n}/${d} are how many?`, `${d}*${m}+${n}`, '', { key: 'steps', steps: closeSum([mulLine(d, m), `${d} ${X} ${n}/${d} = ${n}`], w, '+', n) }],
  };
  return kinds[pick(want || Object.keys(kinds))]();
}

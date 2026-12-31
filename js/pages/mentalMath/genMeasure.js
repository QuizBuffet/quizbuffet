// Level 9, money and measures, as in Ray's lessons XLVII to LII (United States money, dry and liquid
// measure, weight, length, time), with the units people still use. k grows the numbers past 13.
// The trick is the book's: "In 1 qt. there are 2 pt.; then, in 3 qt. there are 3 times 2 pt. = 6 pt.;
// 6 pt. + 1 pt. = 7 pt.", and back again "as many quarts as 2 is contained times in" the pints.
const X = '\u00d7', D = '\u00f7';
// [how many small ones, small, big (more than one), big (one)]
const UNITS = [
  [12, 'inches', 'feet', 'foot'], [3, 'feet', 'yards', 'yard'], [16, 'ounces', 'pounds', 'pound'], [4, 'quarts', 'gallons', 'gallon'],
  [2, 'pints', 'quarts', 'quart'], [60, 'minutes', 'hours', 'hour'], [60, 'seconds', 'minutes', 'minute'], [24, 'hours', 'days', 'day'], [7, 'days', 'weeks', 'week'],
  [12, 'months', 'years', 'year'], [12, 'eggs', 'dozen', 'dozen'], [10, 'dimes', 'dollars', 'dollar'], [4, 'quarters', 'dollars', 'dollar'],
];

export function genMeasure(int, pick, k) {
  const [f, s, bs, b1] = pick(UNITS), n = int(2, 9 + 2 * (k - 1));
  const one = `1 ${b1} = ${f} ${s}`, key = 'one1';
  // over 10 times a number over 10: the tens, then the rest
  const o = n % 10, times = n > 10 && o && f > 10 ? [`10 ${X} ${f} = ${10 * f}`, `${o} ${X} ${f} = ${o * f}`, `${10 * f} + ${o * f} = ${n * f}`] : [`${n} ${X} ${f} = ${n * f}`];
  return pick([
    () => [`How many ${s} in ${n} ${bs}?`, `${n}*${f}`, s, { key, steps: n < 20 ? [one, ...times] : [one, `${n} ${X} ${f} = ${n * f}`] }],
    () => [`${n * f} ${s} are how many ${bs}?`, `${n * f}/${f}`, bs, { key, steps: [one, `${n * f} ${D} ${f} = ${n}`] }],
    () => { const e = int(1, f - 1); return f < 7 || s === 'eggs' ? null : [`How many ${s} are ${n} ${bs} and ${e} more ${s}?`, `${n}*${f}+${e}`, s, { key, steps: [one, `${n} ${X} ${f} = ${n * f}`, `${n * f} + ${e} = ${n * f + e}`] }]; },
    () => { const d = int(1, 4 + k), c = int(5, 95); return [`You pay $${d} for something that costs ${c} cents. How many cents do you get back?`, `${d * 100}-${c}`, 'cents', { key, steps: [`$1 = 100 cents`, ...(d > 1 ? [`$${d} = ${d * 100} cents`] : []), ...change(d * 100, c)] }]; },
    () => { const a = int(2, 7), b = int(2, 9); return [`How many cents are ${a} quarters and ${b} dimes?`, `${a}*25+${b}*10`, 'cents', { key, steps: [`1 quarter = 25 cents, 1 dime = 10 cents`, `${a} ${X} 25 = ${a * 25}`, `${b} ${X} 10 = ${b * 10}`, `${a * 25} + ${b * 10} = ${a * 25 + b * 10}`] }]; },
  ])();
}

// change is counted up to the next dollar: 51 + 49 = 100, then the whole dollars left
function change(pay, c) {
  const up = 100 - c, rest = pay - 100;
  return rest ? [`${c} + ${up} = 100`, `${up} + ${rest} = ${pay - c}`] : [`${c} + ${up} = 100`];
}

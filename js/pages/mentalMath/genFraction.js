// Level 8, fractions, as in Ray's lessons from XXXV on: parts of a number, how many parts in whole
// ones, the whole from a part. Answers are whole numbers. k grows the numbers past level 13.
// Each returns [question, expression, unit, { key, steps }]: the trick comes from the question itself
// and is the book's own (owner 2026-12-30: find the 1 first, then multiply, and "use the book tricks"):
// "In 1 apple there are 2 halves, and in 2 apples there are 2 times 2 halves" (lesson XX); "1/3 of 9 is
// 3; then, 2/3 of 9 are 2 times 3"; "1/8 of the cost is 1/9 of $45 = $5, and the cost is 8 times $5".
const PARTS = ['', '', 'halves', 'thirds', 'fourths', 'fifths', 'sixths', 'sevenths', 'eighths', 'ninths'];
const X = '\u00d7', D = '\u00f7';
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function genFraction(int, pick, k) {
  const d = int(2, 9), n = int(1, d - 1), m = int(2, 9 + 3 * (k - 1)), w = d * m;
  if (gcd(n, d) > 1) return null;
  const one = `1/${d} of ${w} = ${w} ${D} ${d} = ${m}`;
  return pick([
    () => [`What is ${n}/${d} of ${w}?`, n === 1 ? `${w}/${d}` : `${w}/${d}*${n}`, '', { key: 'part', steps: n === 1 ? [`${d} ${X} ${m} = ${w}`, one] : [one, `${n}/${d} of ${w} = ${n} ${X} ${m} = ${n * m}`] }],
    () => [`How many ${PARTS[d]} in ${m}?`, `${m}*${d}`, '', { key: 'one', steps: [`1 = ${d} ${PARTS[d]}`, `${m} ${X} ${d} = ${w}`] }],
    () => [`${n * m} is ${n}/${d} of what number?`, n === 1 ? `${m}*${d}` : `${n * m}/${n}*${d}`, '', { key: 'part', steps: [n === 1 ? `1/${d} is ${m}` : `1/${d} is ${n * m} ${D} ${n} = ${m}`, `${d}/${d} is ${d} ${X} ${m} = ${w}`] }],
    () => (d % 2 || d < 4 ? null : [`What is 1/2 of ${w}, and 1/${d} of ${w} more?`, `${w}/2+${w}/${d}`, '', { key: 'part', steps: [`1/2 of ${w} = ${w / 2}`, one, `${w / 2} + ${m} = ${w / 2 + m}`] }]),
  ])();
}

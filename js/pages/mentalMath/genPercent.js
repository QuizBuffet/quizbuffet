// Level 10, percent and interest, the way Ray's book works them (owner 2026-12-30: use the book's
// tricks). Lesson LXV: "10 per cent is 1/10; 1/10 of 30 = 3; then 30 + 3 = 33": turn the percent into
// a fraction. Lesson LXXII: "The interest for 3 yr. is 3 times 5 = 15 per cent": the percent for all
// the years first, then take it once. k grows the numbers past level 13.
const M = '\u2212', X = '\u00d7', D = '\u00f7';
// [percent, top, bottom of its fraction]
const PCT = [[50, 1, 2], [25, 1, 4], [75, 3, 4], [10, 1, 10], [20, 1, 5], [30, 3, 10], [40, 2, 5], [60, 3, 5], [5, 1, 20], [15, 3, 20]];

export function genPercent(int, pick, k) {
  const [p, a, b] = pick(PCT), n = Math.max(b, 10) * int(1, 10 + 5 * (k - 1));
  if (n % b) return null;
  const one = n / b, part = a * one, ex = a === 1 ? `${n}/${b}` : `${n}/${b}*${a}`;
  const steps = [`${p}% = ${a}/${b}`, `1/${b} of ${n} = ${n} ${D} ${b} = ${one}`, ...(a > 1 ? [`${a}/${b} of ${n} = ${a} ${X} ${one} = ${part}`] : [])];
  return pick([
    () => [`What is ${p}% of ${n}?`, ex, '', { key: 'pct', steps }],
    () => (p > 50 ? null : [`A coat costs $${n}, now ${p}% off. What do you pay?`, `${n}-${ex}`, 'dollars', { key: 'pct', steps: [...steps, `${n} ${M} ${part} = ${n - part}`] }]),
    () => (p > 50 ? null : [`You buy cloth for $${n} and want to gain ${p}%. What must you sell it for?`, `${n}+${ex}`, 'dollars', { key: 'pct', steps: [...steps, `${n} + ${part} = ${n + part}`] }]),
    () => { const c = 100 * int(1, 5 + k), r = int(2, 9), y = int(2, 5), h = c / 100; return [`What is the interest on $${c} at ${r}% a year for ${y} years?`, `${y}*${r}*(${c}/100)`, 'dollars', { key: 'int', steps: [`${y} ${X} ${r} = ${y * r}%`, `1% of ${c} = ${h}`, `${y * r}% of ${c} = ${y * r} ${X} ${h} = ${y * r * h}`] }]; },
  ])();
}

// Level 10 (with genRatio.js), percent and interest, the way Ray's book works them (owner 2026-12-30: use
// the book's tricks), lessons LXIV to LXXVIII: "10 per cent is 1/10; 1/10 of 30 = 3; then 30 + 3 = 33";
// "2 is 2/5 of 5; 2/5 are 40 per cent"; "6/5 of the cost are $12; then the cost is $10"; "The interest
// for 3 yr. is 3 times 5 = 15 per cent"; "6 mo. are 1/2 yr.; 1/2 of 6 per cent = 3 per cent"; the
// principal, the time and the rate from the interest, commission, insurance and present worth.
// Every answer is a whole number. k grows the numbers past level 13.
import { closeSum } from './closeSum.js';
import { divLine } from './divLine.js';
import { mulLine } from './mulLine.js';

const X = '\u00d7', D = '\u00f7';
// [percent, top, bottom of its fraction]
const PCT = [[50, 1, 2], [25, 1, 4], [75, 3, 4], [10, 1, 10], [20, 1, 5], [30, 3, 10], [40, 2, 5], [60, 3, 5], [5, 1, 20], [15, 3, 20]];
// a number that is easy to divide by: in the 12 table, or such a number of tens
const easy = v => v <= 12 || (v % 10 === 0 && v <= 120);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// want: only these kinds; ps: only these per cents (the easy levels).
export function genPercent(int, pick, k, want, ps) {
  const [p, a, b] = pick(ps ? PCT.filter(r => ps.includes(r[0])) : PCT), n = (ps && b < 5 ? b : Math.max(b, 10)) * int(1, ps && b < 5 ? 12 : 10 + 5 * (k - 1));
  const c = 100 * int(1, 5 + k), h = c / 100, r = int(2, 9), y = int(2, 5);
  if (n % b) return null;
  const one = n / b, part = a * one, ex = a === 1 ? `${n}/${b}` : `${n}/${b}*${a}`;
  const steps = [`${p}% = ${a}/${b}`, `1/${b} of ${n}: ${divLine(n, b)}`, ...(a > 1 ? [`${a}/${b} of ${n}: ${mulLine(a, one)}`] : [])];
  const time = `${y} ${X} ${r} = ${y * r}%`, hundredth = `1% of ${c} = ${h}`;
  const kinds = {
    of: () => [`What is ${p}% of ${n}?`, ex, '', { key: 'pct', steps }],
    off: () => (p > 50 ? null : [`A coat costs $${n}, now ${p}% off. What do you pay?`, `${n}-${ex}`, 'dollars', { key: 'pct', steps: closeSum(steps, n, '-', part) }]),
    gain: () => (p > 50 ? null : [`You buy cloth for $${n} and want to gain ${p}%. What must you sell it for?`, `${n}+${ex}`, 'dollars', { key: 'pct', steps: closeSum(steps, n, '+', part) }]),
    interest: () => [`What is the interest on $${c} at ${r}% a year for ${y} years?`, `${y}*${r}*(${c}/100)`, 'dollars', { key: 'int', steps: [time, hundredth, `${y * r}% of ${c}: ${mulLine(y * r, h)}`] }],
    // what per cent one number is of another
    whatPct: () => { const g = gcd(part, n), j = b / (n / g) || 1; return j !== 1 ? null : [`${part} is what per cent of ${n}?`, `${part}*100/${n}`, 'per cent', { key: 'pctOf', steps: [a === 1 ? `${mulLine(b, part)}, so ${part} is 1/${b} of ${n}` : `${n} \u00f7 ${b} = ${one}, so ${part} is ${a}/${b} of ${n}`, `1/${b} is 100 ${D} ${b} = ${100 / b}%`, ...(a > 1 ? [`${a} ${X} ${100 / b} = ${p}%`] : [])] }]; },
    // the cost from the price and the gain
    cost: () => (b > 10 || p > 50 ? null : [`Cloth sold for $${n + part} gave a gain of ${p}%. What did it cost?`, `${n + part}/${a + b}*${b}`, 'dollars', { key: 'part', steps: [`${p}% = ${a}/${b}, so $${n + part} is ${a + b}/${b} of the cost`, `1/${b} is: ${divLine(n + part, a + b)}`, `${b}/${b} is: ${mulLine(b, one)}`] }]),
    fee: () => [pick([`An agent sells goods for $${c} at ${r}% commission. How much does the agent earn?`, `A house is insured for $${c} at ${r}%. What does the insurance cost?`]), `${r}*(${c}/100)`, 'dollars', { key: 'one100', steps: [hundredth, mulLine(r, h)] }],
    // interest for months, and for days with the book's year of 360
    months: () => { const mo = pick([2, 3, 4, 6, 8, 9]), t = r * mo / 12, days = int(0, 1) && mo < 6, g = gcd(mo, 12); return t % 1 ? null : [`What is the interest on $${c} for ${days ? `${mo * 30} days` : `${mo} months`} at ${r}% a year${days ? ' (360 days)' : ''}?`, `${r}*${mo}/12*(${c}/100)`, 'dollars', { key: 'int', steps: [`${days ? `${mo * 30} days` : `${mo} months`} is ${mo / g}/${12 / g} of a year`, `${mo / g}/${12 / g} of ${r}% = ${t}%`, hundredth, ...(t > 1 ? [mulLine(t, h)] : [])] }]; },
    // the principal, the time and the rate
    principal: () => { const i = y * r * h; return !easy(y * r) ? null : [`What sum gives $${i} interest in ${y} years at ${r}% a year?`, `${i}/(${y}*${r})*100`, 'dollars', { key: 'one100', steps: [time, `1% is: ${divLine(i, y * r)}`, `100 ${X} ${h} = ${c}`] }]; },
    years: () => { const i = y * r * h; return !easy(r * h) ? null : [`In how many years will $${c} give $${i} interest at ${r}% a year?`, `${i}/(${r}*(${c}/100))`, 'years', { key: 'one100', steps: [hundredth, `1 year: ${mulLine(r, h)}`, divLine(i, r * h)] }]; },
    rate: () => { const i = y * r * h; return !easy(y * h) ? null : [`At what per cent a year will $${c} give $${i} interest in ${y} years?`, `${i}/(${y}*(${c}/100))`, 'per cent', { key: 'one100', steps: [hundredth, `1% for ${y} years: ${mulLine(y, h)}`, divLine(i, y * h)] }]; },
    // present worth: what it is worth today
    worth: () => { const [z, u, v] = pick([[2, 5, 10], [4, 5, 5], [2, 10, 5], [5, 5, 4], [5, 4, 5], [5, 10, 2]]), o = 10 * int(1, 6 + 2 * k); return [`What is the present worth of $${(v + 1) * o} due in ${z} years at ${u}% interest?`, `${(v + 1) * o}/${v + 1}*${v}`, 'dollars', { key: 'part', steps: [`${z} ${X} ${u} = ${z * u}%, which is 1/${v}`, `$${(v + 1) * o} is ${v + 1}/${v} of the present worth`, `1/${v} is: ${divLine((v + 1) * o, v + 1)}`, `${v}/${v} is: ${mulLine(v, o)}`] }]; },
  };
  return kinds[pick(want || Object.keys(kinds))]();
}

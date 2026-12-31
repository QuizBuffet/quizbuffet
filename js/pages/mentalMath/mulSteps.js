// a x b in the head: { key, steps }, or null for a fact of the table (owner's review, 2026-12-30: "start
// from a x 5 or x 10 fact and add or take away one group; do not walk up by ones and twos").
//   8 x 6: 8 x 5 = 40, 40 + 8 = 48. 7 x 9: 70 - 7. 7 x 3: 7 + 7 = 14, 14 + 7 = 21. 7 x 4: double twice.
//   7 x 12: 70 + 14. 7 x 38: 7 x 30 and 7 x 8. 26 x 26: 400, 240 and 36.
import { addSteps } from './addSteps.js';

const M = '\u2212', X = '\u00d7';
const x = (a, b) => `${a} ${X} ${b} = ${a * b}`;

export function mulSteps(a, b) {
  const big = Math.max(a, b), small = Math.min(a, b), o = big % 10, t = big - o;
  if (small < 2 || (big <= 12 && (small === 2 || big === 10 || small === 10 || big <= 5 || (small === 5 && big < 11)))) return null;
  if (big <= 12) {
    if (big === 9 || small === 9) { const n = big === 9 ? small : big; return { key: 'nine', steps: [x(10, n), `${10 * n} ${M} ${n} = ${9 * n}`] }; }
    if (big === 11) return { key: 'split', steps: [x(small, 10), `${small * 10} + ${small} = ${small * 11}`] };
    if (big === 12) return { key: 'split', steps: [x(small, 10), x(small, 2), `${small * 10} + ${small * 2} = ${small * 12}`] };
    if (small === 4) return { key: 'double', steps: [x(2, big), x(2, 2 * big)] };
    if (small === 3) return { key: 'thrice', steps: [`${big} + ${big} = ${2 * big}`, `${2 * big} + ${big} = ${3 * big}`] };
    if (small === 5) return null;
    if (small === 6) return { key: 'five', steps: [x(big, 5), `${big * 5} + ${big} = ${big * 6}`] };
    if (small === 7) return { key: 'five', steps: [x(big, 5), x(big, 2), `${big * 5} + ${big * 2} = ${big * 7}`] };
    return { key: 'nine', steps: [x(10, big), x(2, big), `${10 * big} ${M} ${2 * big} = ${small * big}`] };
  }
  if (big === small) return square(big);
  if (small === 10) return null;
  if (!o && big < 100) return small * (t / 10) ? { key: 'zero', steps: [x(small, t / 10), x(small, big)] } : null;
  if (o === 9 && big < 100) return { key: 'round', steps: [x(small, big + 1), `${small * (big + 1)} ${M} ${small} = ${small * big}`] };
  if (small === 4 && big < 50) return { key: 'double', steps: [x(2, big), x(2, 2 * big)] };
  const parts = [big - (big % 100), t % 100, o].filter(Boolean);
  const steps = parts.map(p => x(small, p));
  let v = small * parts[0];
  for (const p of parts.slice(1)) { steps.push(...(parts.length === 2 ? addSteps(v, small * p) : [`${v} + ${small * p} = ${v + small * p}`])); v += small * p; }
  return { key: 'split', steps };
}

// 13 to 17: ten times the number with its ones added, and the square of the ones; 18 and 19 from 20;
// over 20 the square of the tens, twice tens times ones, and the square of the ones, from the ten just
// above when the ones are 7 or more
function square(n) {
  const o = n % 10, up = o >= 7 && n > 20, t = up ? n + 10 - o : n - o, e = up ? 10 - o : o;
  if (!o) return { key: 'zero', steps: [x(n / 10, n / 10), x(n, n)] };
  if (n < 18) return { key: 'sqten', steps: [x(10, n + o), x(o, o), `${10 * (n + o)} + ${o * o} = ${n * n}`] };
  if (n < 20) return { key: 'round', steps: [x(n, 20), ...(n === 18 ? [x(n, 2)] : []), `${n * 20} ${M} ${n * (20 - n)} = ${n * n}`] };
  const v = up ? t * t - 2 * t * e : t * t + 2 * t * e;
  return { key: 'split', steps: [x(t, t), `2 ${X} ${t} ${X} ${e} = ${2 * t * e}`, `${t * t} ${up ? M : '+'} ${2 * t * e} = ${v}`, x(e, e), `${v} + ${e * e} = ${n * n}`] };
}

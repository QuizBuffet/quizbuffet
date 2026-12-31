// a / b in the head: { key, steps }, or null for a fact of the table (owner's review, 2026-12-30: never
// use the answer before it is worked out). By 10 drop the zero, by 2 halve it, by 25 count four to
// every hundred; else take out 5 or 10 lots, divide what is left and add (78 / 6: 60, 18 left, 3, so
// 13); from 20 lots on, the tens and the ones apart (264 / 8: 240 / 8 = 30, 24 / 8 = 3, so 33).
import { mulLine } from './mulLine.js';

const M = '\u2212', X = '\u00d7', D = '\u00f7';

export function divSteps(a, b) {
  const q = a / b, o = q % 10, d = (x, y) => `${x} ${D} ${y} = ${x / y}`;
  if (b === 1 || q === 1) return null;
  if (b === 10) return { key: 'zero', steps: [`Drop the zero: ${d(a, b)}`] };
  if (b === 25 && a >= 100) {
    const h = Math.floor(a / 100), r = a % 100;
    return { key: 'steps', steps: ['4 twenty-fives in 100', mulLine(h, 4), ...(r ? [`${r / 25} more in ${r}`, `${h * 4} + ${r / 25} = ${q}`] : [])] };
  }
  if (q <= 5 || q === 10 || (b <= 5 && q <= 10 && b !== 4 && b !== 3) || (b === 4 && q < 6) || (b === 3 && q < 6)) return null;
  const parts = [q - (q % 100), (q % 100) - o, o].filter(Boolean);
  const total = parts.length > 1 ? [`${parts.join(' + ')} = ${q}`] : [];
  if (b === 2) return { key: 'half', steps: [...(parts.length > 1 ? parts : [q / 10, q]).map(p => `Half of ${2 * p} is ${p}`), ...total] };
  if (q === 9) return { key: 'lots', steps: [`${b} ${X} 10 = ${10 * b}`, `${10 * b} ${M} ${a} = ${b}, one lot too many`, `10 ${M} 1 = 9`] };
  if (q < 20) {
    const n = q < 10 ? 5 : 10, left = a - n * b;
    return { key: 'lots', steps: [`${b} ${X} ${n} = ${n * b}`, `${a} ${M} ${n * b} = ${left}`, d(left, b), `${n} + ${q - n} = ${q}`] };
  }
  if (parts.length === 1) { const z = 10 ** (String(q).length - String(q).replace(/0+$/, '').length); return { key: 'zero', steps: [d(a / z, b), d(a, b)] }; }
  return { key: 'tens', steps: [...parts.map(p => d(p * b, b)), ...total] };
}

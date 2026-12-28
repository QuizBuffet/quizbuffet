import { money } from './money.js';

// The worked line for "p% of $a", the way it is done in your head (owner 2026-12-28): 10% first,
// then half of it for a 5 (15% = 10% + 5%, 35% = 30% + 5%), or 1% for the rest (12% = 10% + 2%,
// 22% = 20% + 2%, 18% = 20% - 2%). a in whole dollars, so every step is exact cents.
export function pctHow(a, p, answer) {
  const v = { a: money(a * 100, true), p, ten: money(a * 10), one: money(a), answer: money(answer) };
  if (p % 10 === 5) {
    const t = p - 5;
    return t === 10 ? ['os.warm.howPctTenHalf', { ...v, five: money(a * 5) }]
      : ['os.warm.howPctTensHalf', { ...v, t, tens: money(a * t), five: money(a * 5) }];
  }
  const t = Math.round(p / 10) * 10, u = Math.abs(p - t);
  if (!u) return ['os.warm.howPct', v];
  const parts = { ...v, t, tens: money(a * t), u, ones: money(a * u) };
  if (p < t) return ['os.warm.howPctTensLess', parts];
  return t === 10 ? ['os.warm.howPctTenOnes', parts] : ['os.warm.howPctTensOnes', parts];
}

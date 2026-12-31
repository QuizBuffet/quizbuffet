// a + b in the head, negatives too: { key, steps } (owner 2026-12-30: "-5 + 35 is 30, then -4 + 30
// is 26: I remove the small number that makes the big number divisible by ten").
//   Opposite signs: turned into big minus small (-9 + 35 = 35 - 9), then down to the ten first
//   (35 - 5 = 30) and the rest (30 - 4 = 26). A negative answer works it out without the sign, then
//   puts the sign back (12 - 35 = -23).
//   Same sign: up to the ten first (58 + 2 = 60, 60 + 5 = 65), both negative the same way.
//   Two numbers of 10 or more. Minus: count up digit by digit when no digit has to borrow, for
//   -27 + 15 (15 + 2 = 17, 17 + 10 = 27, 2 + 10 = 12, so -12; owner 2026-12-30), else take the same off both until the second is round
//   (56 - 38 = 50 - 32 = 48 - 30 = 18). Plus, when the ones pass ten: move a little across so one is
//   round (58 + 27 = 60 + 25). What is left goes in parts: hundreds, tens, ones.
// full: always split; without it a sum within 20 stays one line. plain: always one line.
import { signed } from './signed.js';

const M = '\u2212';

export function sumSteps(a, b, full, plain) {
  const same = a * b >= 0, p = Math.abs(a), q = Math.abs(b);
  const line = `${signed(a)} ${b < 0 ? M : '+'} ${signed(q)} = `;
  const big = Math.max(p, q), small = Math.min(p, q);
  if (!small || plain || (!full && big <= 20)) return { key: null, steps: [line + signed(a + b)] };
  const bothNeg = same && a < 0, up = same;
  const steps = [];
  let cur = big;
  const go = n => {
    const next = up ? cur + n : cur - n;
    steps.push(`${signed(bothNeg ? -cur : cur)} ${up && !bothNeg ? '+' : M} ${signed(n)} = ${signed(bothNeg ? -next : next)}`);
    cur = next;
  };
  let rest = small, shift = null;
  // no digit of the small one is bigger than the digit above it: count up, ones first
  const over = [...String(small)].reverse(), under = [...String(big)].reverse();
  if (!up && small >= 10 && small % 10 && over.every((d, i) => d <= under[i])) {
    const gaps = [...String(big - small)].reverse().map((d, i) => Number(d) * 10 ** i).filter(Boolean);
    let v = small;
    for (const g of gaps) { steps.push(`${signed(v)} + ${signed(g)} = ${signed(v + g)}`); v += g; }
    if (gaps.length > 1) steps.push(`${gaps.map(signed).join(' + ')} = ${signed(big - small)}`);
    steps.push(line + signed(a + b));
    return { key: 'up', steps };
  }
  if (small >= 10 && small % 10 && !up) {
    // the same off both: first what makes the big one round, then what is left of the small one's ones
    const o = small % 10, first = cur % 10 && cur % 10 < o ? cur % 10 : o;
    for (const n of first < o ? [first, o - first] : [o]) {
      steps.push(`${signed(cur)} ${M} ${signed(rest)} = ${signed(cur - n)} ${M} ${signed(rest - n)}`);
      cur -= n; rest -= n;
    }
    shift = 'same';
  } else if (small >= 10 && up && (cur % 10) + (small % 10) > 10) {
    // move across from the number further from a ten to the closer one
    let to = cur, from = small;
    if (small % 10 > cur % 10) [to, from] = [small, cur];
    const n = 10 - (to % 10), s = bothNeg ? -1 : 1, op = bothNeg ? M : '+';
    steps.push(`${signed(s * big)} ${op} ${signed(small)} = ${signed(s * (to + n))} ${op} ${signed(from - n)}`);
    cur = Math.max(to + n, from - n); rest = Math.min(to + n, from - n);
    if (to + n >= from - n && from - n < 100) { go(from - n); rest = 0; }
    shift = 'move';
  }
  const digits = String(rest), parts = [];
  [...digits].forEach((d, i) => { const v = Number(d) * 10 ** (digits.length - 1 - i); if (v) parts.push(v); });
  let crossed = false;
  for (const v of parts) {
    const gap = up ? 10 - (cur % 10) : cur % 10;
    if (v < 10 && cur % 10 && v > gap) { crossed = true; go(gap); go(v - gap); } else go(v);
  }
  if (!same) {
    // turn it round first, or put the sign back at the end
    if (a + b < 0) steps.push(line + signed(a + b));
    else if (a < 0) steps.unshift(`${line}${signed(big)} ${M} ${signed(small)}`);
  }
  return { key: shift || (parts.length > 1 ? 'tens' : crossed ? (up ? 'ten' : 'down') : null), steps };
}

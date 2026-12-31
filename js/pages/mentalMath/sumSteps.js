// a + b in the head, negatives too: { key, steps }. The owner's way (2026-12-30): get to a ten (or a
// hundred) in ONE go, then do what is left, in as few lines as possible.
//   35 - 9: 35 - 5 = 30, 30 - 4 = 26. 58 + 7: 58 + 2 = 60, 60 + 5 = 65.
//   27 - 15, no digit has to borrow: count up, 15 + 2 = 17, 17 + 10 = 27, so 12.
//   88 - 116: (88 - 16) - (116 - 16) = 72 - 100; 72 + 28 = 100, so -28.
//   42 - 27: one shift that makes the number taken away round, (42 - 7) - (27 - 7) = 35 - 20 = 15.
//   58 + 27: move 2 across, (58 + 2) + (27 - 2) = 60 + 25. 84 + 38: move 16, 100 + 22.
//   Hundreds of the second number go first (345 - 278: 345 - 200 = 145, 145 - 78 = 100 - 33).
//   Opposite signs are turned into big minus small; a negative answer is worked out without the sign,
//   then the sign goes back (88 - 116 = -28).
// full: always split; without it a sum within 20 stays one line. plain: always one line.
import { signed } from './signed.js';

const M = '\u2212';

export function sumSteps(a, b, full, plain) {
  const up = a * b >= 0, p = Math.abs(a), q = Math.abs(b);
  const last = `${signed(a)} ${b < 0 ? M : '+'} ${signed(q)} = ${signed(a + b)}`;
  const big = Math.max(p, q), small = Math.min(p, q);
  if (!small || plain || (!full && big <= 20 && (!up || big + small <= 20))) return { key: null, steps: [last] };
  const s = up && a < 0 ? -1 : 1, op = up && s > 0 ? '+' : M;
  const pair = (x, y) => `${signed(s * x)} ${op} ${signed(y)}`;
  const steps = [];
  // what came off both sides is always shown (owner 2026-12-30), in the problem's own order:
  // (88 - 16) - (116 - 16) = 72 - 100, or -(56 - 8) + (38 - 8) = -48 + 30
  let own = !up && a + b < 0 && small < 100;
  const minus = (x, y) => (!own ? `${x} ${M} ${y}` : a < 0 ? `${M}${x} + ${y}` : `${y} ${M} ${x}`);
  const off = (x, y, n) => `${minus(`(${signed(x)} ${M} ${n})`, `(${signed(y)} ${M} ${n})`)} = ${minus(signed(x - n), signed(y - n))}`;
  let cur = big, rest = small, key = null;
  const go = n => { const next = up ? cur + n : cur - n; steps.push(`${pair(cur, n)} = ${signed(s * next)}`); cur = next; rest -= n; };
  const done = () => { if (!up && a + b < 0) steps.push(last); else if (!up && a < 0 && steps.length < 5) steps.unshift(`${signed(a)} + ${signed(b)} = ${pair(big, small)}`); return { key, steps }; };

  if (!up && big === small) return { key: null, steps: [last] };
  // a few apart, or a round number just above: count up (148 - 149: 148 + 1 = 149, so -1; 40 - 37: 37 + 3 = 40)
  if (!up && small >= 10 && big - small <= 10 && (small % 10 <= big % 10 || big % 10 === 0)) return { key: 'up', steps: [`${signed(small)} + ${big - small} = ${signed(big)}`, last] };

  // two digits, nothing to borrow: count up from the small one, ones first
  if (!up && big < 100 && small >= 10 && small % 10 && small % 10 <= big % 10) {
    const ones = (big % 10) - (small % 10), tens = big - small - ones;
    if (ones) steps.push(`${small} + ${ones} = ${small + ones}`);
    if (tens) steps.push(`${small + ones} + ${tens} = ${big}`);
    if (ones && tens) steps.push(`${ones} + ${tens} = ${big - small}`);
    key = 'up';
    steps.push(last);
    return { key, steps };
  }

  if (rest >= 100) {
    const h = rest - (rest % 100);
    key = 'tens';
    for (const [i, d] of [...String(h)].entries()) if (d !== '0') go(Number(d) * 10 ** (String(h).length - 1 - i));
  }
  if (rest >= 10 && !up) {
    const r = cur % 100, o = cur % 10;
    if (r && rest > r && cur > 100) {
      // down to the hundred in one go
      const c = cur - r, y = rest - r, v = c - y;
      steps.push(off(cur, rest, r), c === 100 ? `${y} + ${v} = 100` : `${pair(c, y)} = ${signed(v)}`);
      if (c === 100 && a + b > 0) steps.push(`${pair(big, small)} = ${signed(v)}`);
      key = 'same';
      return done();
    }
    if (rest % 10 > o) {
      // one clean shift: take the small number's ones off both, so it is round
      // 29 - 40 is worked out as 40 - 29, then the sign goes back
      if (a > 0) own = false;
      const z = rest % 10, x = cur - z, y = rest - z;
      steps.push(off(cur, rest, z), `${minus(signed(x), signed(y))} = ${signed(own ? y - x : x - y)}`);
      key = 'same';
      return own ? { key, steps } : done();
    }
  }
  if (rest >= 10 && up) {
    const r = cur % 100;
    let n = 0, to = cur, from = rest;
    if (r && r + rest >= 100) n = 100 - r;
    else if ((cur % 10) + (rest % 10) > 10) { if (rest % 10 > cur % 10) [to, from] = [rest, cur]; n = 10 - (to % 10); }
    if (n) {
      const x = Math.max(to + n, from - n), y = Math.min(to + n, from - n);
      // the number that got n sits first when it is the bigger one after the move
      const got = `(${signed(to)} + ${n})`, gave = `(${signed(from)} ${M} ${n})`, first = to + n >= from - n;
      const moved = `${s < 0 ? M : ''}${first ? got : gave} ${op} ${first ? gave : got}`;
      if (y) steps.push(`${moved} = ${pair(x, y)}`, `${pair(x, y)} = ${signed(s * (x + y))}`);
      else steps.push(`${pair(cur, rest)} = ${signed(s * x)}`);
      key = y ? 'move' : key;
      return done();
    }
  }
  if (rest >= 10) { key = rest % 10 ? 'tens' : key; go(rest - (rest % 10)); }
  if (rest) {
    const gap = up ? 10 - (cur % 10) : cur % 10;
    if (cur % 10 && rest > gap) { key = key || (up ? 'ten' : 'down'); go(gap); }
    go(rest);
  }
  return done();
}

// A fresh problem for a level of an endless Start round (owner 2026-12-30: "based on the math from
// the book how many levels should we have", then "build the 13 levels"). Each level teaches one
// thing; levels 1 to 10 follow the order of Ray's book (1877), 11 to 13 are ours. From 14 on every
// kind comes mixed with numbers that grow with the level, with no last level.
//   1 small plus, 2 small minus, 3 two-digit plus and minus, 4 plus and minus in a row, 5 times,
//   6 divide, 7 more than one step, 8 fractions, 9 money and measures, 10 percent and interest,
//   11 negatives, 12 squares and square roots, 13 pi and circles.
// Returns { q, x, u, lv, tr? } (tr: the problem's own quick trick, { key, steps }, for levels 7 to 10
// and 13, where the trick comes from the question; else trickFor.js works one out from x): the answer is always worked out from x (evalExpr) and always whole.
// The 1-minute challenge and the Daily 10 keep their own problems (genProblem.js).
import { genMeasure } from './genMeasure.js';
import { genPercent } from './genPercent.js';
import { genFraction } from './genFraction.js';
import { genCircle } from './genCircle.js';

const M = '\u2212', X = '\u00d7', D = '\u00f7', R = '\u221a';

export function genLevel(lv, rand) {
  const int = (a, b) => a + Math.floor(rand() * (b - a + 1));
  const pick = list => list[Math.floor(rand() * list.length)];
  // k: 1 on the teaching levels, then 2 at level 14, 3 at level 15 ...
  const k = Math.max(1, lv - 12), g = k - 1;
  const levels = {
    1: [
      () => { const a = int(1, 9), b = int(1, 9); return [`${a} and ${b} are how many?`, `${a}+${b}`]; },
      () => { const a = int(1, 6), b = int(1, 6), c = int(1, 6); return [`${a} and ${b} and ${c} are how many?`, `${a}+${b}+${c}`]; },
    ],
    2: [
      () => { const b = int(1, 9), a = b + int(1, 9); return [`${b} from ${a} leaves how many?`, `${a}-${b}`]; },
      () => { const a = int(11, 20), b = int(2, 9); return [`${a} less ${b} are how many?`, `${a}-${b}`]; },
    ],
    3: [
      () => { const a = int(12, 89) + 100 * g, b = int(3, 49) + 60 * g; return [`How many are ${a} and ${b}?`, `${a}+${b}`]; },
      () => { const b = int(3, 49) + 40 * g, a = b + int(11, 50) + 50 * g; return [`${a} less ${b} are how many?`, `${a}-${b}`]; },
    ],
    4: [
      () => { const a = int(5, 9), b = int(1, a - 1), c = int(2, 9), d = int(1, 9), e = int(1, 9); return a - b + c - d >= 0 && [`${a} ${M} ${b} + ${c} ${M} ${d} + ${e} = ?`, `${a}-${b}+${c}-${d}+${e}`]; },
      () => { const a = int(10, 40) * k, b = int(5, 30) * k, c = int(5, 30) * k; return a + b >= c && [`${a} + ${b} ${M} ${c} = ?`, `${a}+${b}-${c}`]; },
      () => { const a = int(20, 60) * k, b = int(3, 19) * k, c = int(3, 30) * k; return a >= b && [`${a} ${M} ${b} + ${c} = ?`, `${a}-${b}+${c}`]; },
    ],
    5: [
      () => { const a = int(2, 12 + 4 * g), b = int(3, 9); return [`How many are ${a} times ${b}?`, `${a}*${b}`]; },
      () => { const c = int(2, 12 + 2 * g), y = int(3, 12); return [`If 1 yard of ribbon cost ${c} cents, what will ${y} yards cost?`, `${c}*${y}`, 'cents']; },
    ],
    6: [
      () => { const b = int(2, 12 + g), n = int(3, 12 + 2 * g); return [`How many times is ${b} contained in ${b * n}?`, `${b * n}/${b}`]; },
      () => { const n = pick(['apples', 'pears', 'oranges', 'lemons', 'marbles']), c = int(2, 9), m = int(3, 13 + 2 * g); return [`At ${c} cents each, how many ${n} can you buy for ${c * m} cents?`, `${c * m}/${c}`, n]; },
    ],
    7: [
      () => { const a = int(3, 9), b = int(3, 9), c = int(4, 29) * k; return [`How many are ${a} times ${b}, and ${c} more?`, `${a}*${b}+${c}`]; },
      () => { const a = int(4, 12), b = int(4, 9), c = int(3, 20); return a * b > c && [`${a} ${X} ${b} ${M} ${c} = ?`, `${a}*${b}-${c}`]; },
      () => { const a = int(2, 9), b = int(2, 9), c = int(3, 9); return [`(${a} + ${b}) ${X} ${c} = ?`, `(${a}+${b})*${c}`]; },
      () => { const b = int(2, 9), n = int(3, 12), c = int(3, 30) * k; return [`${b * n} ${D} ${b} + ${c} = ?`, `${b * n}/${b}+${c}`]; },
      () => { const n = int(2, 6), p = int(3, 12), m = int(2, 6), r = int(2, 9); return [`${n} pens at ${p} cents and ${m} pads at ${r} cents cost how much?`, `${n}*${p}+${m}*${r}`, 'cents', { key: 'steps', steps: [`Pens: ${n} ${X} ${p} = ${n * p} cents`, `Pads: ${m} ${X} ${r} = ${m * r} cents`, `Both: ${n * p} + ${m * r} = ${n * p + m * r}`] }]; },
    ],
    8: [() => genFraction(int, pick, k)],
    9: [() => genMeasure(int, pick, k)],
    10: [() => genPercent(int, pick, k)],
    11: [
      () => { const a = int(1, 40) * k, b = a + int(1, 40); return [`${a} ${M} ${b} = ?`, `${a}-${b}`]; },
      () => { const a = int(2, 60) * k, b = int(2, 60) * k; return [`${M}${a} + ${b} = ?`, `-${a}+${b}`]; },
      () => { const a = int(2, 30) * k, b = int(2, 30) * k; return [`${M}${a} ${M} ${b} = ?`, `-${a}-${b}`]; },
      () => { const a = int(2, 9 + g), b = int(2, 9); return [`(${M}${a}) ${X} ${b} = ?`, `(-${a})*${b}`]; },
      () => { const b = int(2, 9), n = int(2, 12 + g); return [`${M}${b * n} ${D} ${b} = ?`, `-${b * n}/${b}`]; },
      () => { const a = int(2, 9), b = int(2, 9), c = int(5, 60) * k; return [`(${M}${a}) ${X} ${b} + ${c} = ?`, `(-${a})*${b}+${c}`]; },
    ],
    12: [
      () => { const n = int(4, Math.min(60, 20 + 2 * g)); return [`${n}\u00b2 = ?`, `${n}*${n}`]; },
      () => { const n = int(4, Math.min(60, 20 + 2 * g)); return [`${R}${n * n} = ?`, `${R}${n * n}`]; },
      () => { const n = int(3, 15 + g), c = int(3, 40); return [`${R}${n * n} + ${c} = ?`, `${R}${n * n}+${c}`]; },
      () => { const n = int(3, 12), c = int(3, 9); return [`${R}${n * n} ${X} ${c} = ?`, `${R}${n * n}*${c}`]; },
      () => { const a = int(3, 12), b = int(3, 12); return [`${a}\u00b2 + ${b}\u00b2 = ?`, `${a}*${a}+${b}*${b}`]; },
    ],
    13: [() => genCircle(int, pick, k)],
  };
  // past 13: any level from 3 up (1 and 2 stay small whatever the level)
  for (;;) {
    const p = pick(levels[lv] || levels[int(3, 13)])();
    if (p) return { q: p[0], x: p[1], u: p[2] || '', lv, ...(p[3] ? { tr: p[3] } : {}) };
  }
}

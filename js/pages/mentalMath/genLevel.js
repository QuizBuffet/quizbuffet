// A fresh problem for a level of an endless Start round. The levels are the LADDER of mentalMathLadder.js
// (the owner's review, 2026-12-30): 1 to 42 in genEasy.js, then fractions, measures and percent one kind at a
// time, bigger numbers only from 67. From 72 on, for ever, every kind comes mixed, Ray's wider topics too (fraction
// arithmetic, ratio, commission, interest for months, present worth), with numbers that grow and no last level.
// bonus: a bonus round instead (negatives, roots, circles; not in Ray's book), whose numbers grow with lv.
// Returns { q, x, u, lv, tr? } (tr: the problem's own quick trick, { key, steps }, where the trick comes
// from the question; else trickFor.js works one out from x): the answer is always worked out from x
// (evalExpr) and always whole. The 1-minute challenge and the Daily 10 keep genProblem.js.
import { BONUS, LADDER } from '../../data/mentalMathLadder.js';
import { genEasy } from './genEasy.js';
import { genMeasure } from './genMeasure.js';
import { genPercent } from './genPercent.js';
import { genFraction } from './genFraction.js';
import { genCircle } from './genCircle.js';
import { genRatio } from './genRatio.js';
import { closeSum } from './closeSum.js';
import { mulLine } from './mulLine.js';
import { commas } from './commas.js';

const M = '\u2212', X = '\u00d7', D = '\u00f7', R = '\u221a';

export function genLevel(lv, rand, bonus) {
  const int = (a, b) => a + Math.floor(rand() * (b - a + 1));
  const pick = list => list[Math.floor(rand() * list.length)];
  // k makes the numbers grow: 1 on the named levels, 3 on the big-number ones, then slowly up on the
  // mixed levels (one step every 3, with no end) and in a bonus round (one every 2)
  const own = LADDER[lv - 1], big = own && own[0].startsWith('big');
  const k = bonus ? 1 + Math.floor((lv - 1) / 2) : big ? 3 : own ? 1 : 2 + Math.floor((lv - LADDER.length - 1) / 3), g = k - 1;
  const kinds = {
    sums: [
      () => { const a = int(12, 89) + 100 * g, b = int(3, 49) + 60 * g; return [`How many are ${a} and ${b}?`, `${a}+${b}`]; },
      () => { const b = int(3, 49) + 40 * g, a = b + int(11, 50) + 50 * g; return [`${a} less ${b} are how many?`, `${a}-${b}`]; },
      () => { const b = int(8, 49) + 40 * g, a = b + int(8, 50) + 50 * g; return pick([[`A farmer had ${a} sheep and sold ${b}. How many were left?`, `${a}-${b}`, 'sheep'], [`${b} of the ${a} apples on a tree fell off. How many are still on it?`, `${a}-${b}`, 'apples']]); },
      () => { const a = int(12, 60) + 100 * g, b = int(8, 39) + 60 * g; return pick([[`A horse cost $${a} and a cow $${b}. What did both cost?`, `${a}+${b}`, 'dollars'], [`Two boys picked ${a} and ${b} nuts. How many did both pick?`, `${a}+${b}`, 'nuts']]); },
    ],
    row: [
      () => { const a = int(20, 60) * k, b = int(3, 19) * k, c = int(3, 30) * k; return [`Ann had ${a} cents, spent ${b} and then earned ${c}. How many cents has Ann now?`, `${a}-${b}+${c}`, 'cents']; },
      () => { const a = int(5, 9) * k, b = int(1, 4) * k, c = int(2, 9) * k, d = int(1, 9) * k, e = int(1, 9) * k; return a - b + c - d >= 0 && [`${a} ${M} ${b} + ${c} ${M} ${d} + ${e} = ?`, `${a}-${b}+${c}-${d}+${e}`]; },
      () => { const a = int(10, 40) * k, b = int(5, 30) * k, c = int(5, 30) * k; return a + b >= c && [`${a} + ${b} ${M} ${c} = ?`, `${a}+${b}-${c}`]; },
      () => { const a = int(20, 60) * k, b = int(3, 19) * k, c = int(3, 30) * k; return a >= b && [`${a} ${M} ${b} + ${c} = ?`, `${a}-${b}+${c}`]; },
    ],
    times: [
      () => { const a = int(13, 45 + 4 * g), b = int(3, 9); return [`How many are ${a} times ${b}?`, `${a}*${b}`]; },
      () => { const c = int(13, 35 + 2 * g), y = int(3, 9); return [`If 1 yard of ribbon cost ${c} cents, what will ${y} yards cost?`, `${c}*${y}`, 'cents']; },
    ],
    divide: [
      () => { const b = int(1, 8) === 1 ? 25 : int(2, 12), n = int(11, 25 + 2 * g); return [`How many times is ${b} contained in ${b * n}?`, `${b * n}/${b}`]; },
      () => { const n = pick(['apples', 'pears', 'oranges', 'lemons', 'marbles']), c = int(2, 12), m = int(11, 25 + 2 * g); return [`At ${c} cents each, how many ${n} can you buy for ${c * m} cents?`, `${c * m}/${c}`, n]; },
    ],
    more: [
      () => { const a = int(3, 9 + g), b = int(3, 9), c = int(4, 29) * k; return [`How many are ${a} times ${b}, and ${c} more?`, `${a}*${b}+${c}`]; },
      () => { const a = int(4, 12 + g), b = int(4, 9), c = int(3, 20) * k; return a * b > c && [`${a} ${X} ${b} ${M} ${c} = ?`, `${a}*${b}-${c}`]; },
      () => { const a = int(2, 9 + g), b = int(2, 9 + g), c = int(3, 9); return [`(${a} + ${b}) ${X} ${c} = ?`, `(${a}+${b})*${c}`]; },
      () => { const b = int(2, 9), n = int(3, 12 + g), c = int(3, 30) * k; return [`${b * n} ${D} ${b} + ${c} = ?`, `${b * n}/${b}+${c}`]; },
      () => { const n = int(2, 6), p = int(3, 12 + g), m = int(2, 6), r = int(2, 9 + g); return [`${n} pens at ${p} cents and ${m} pads at ${r} cents cost how much?`, `${n}*${p}+${m}*${r}`, 'cents', { key: 'steps', steps: closeSum([`Pens: ${mulLine(n, p)}`, `Pads: ${mulLine(m, r)}`], n * p, '+', m * r) }]; },
    ],
    fractions: [() => genFraction(int, pick, k)],
    measures: [() => genMeasure(int, pick, k)],
    percent: [() => genPercent(int, pick, k), () => genPercent(int, pick, k), () => genPercent(int, pick, k), () => genRatio(int, pick, k)],
    negatives: [
      () => { const a = int(1, 40) * k, b = a + int(1, 40); return [`${a} ${M} ${b} = ?`, `${a}-${b}`]; },
      () => { const a = int(2, 60) * k, b = int(2, 60) * k; return [`${M}${a} + ${b} = ?`, `-${a}+${b}`]; },
      () => { const a = int(2, 30) * k, b = int(2, 30) * k; return [`${M}${a} ${M} ${b} = ?`, `-${a}-${b}`]; },
      () => { const a = int(2, 9 + g), b = int(2, 9); return [`(${M}${a}) ${X} ${b} = ?`, `(-${a})*${b}`]; },
      () => { const b = int(2, 9), n = int(2, 12 + g); return [`${M}${b * n} ${D} ${b} = ?`, `-${b * n}/${b}`]; },
      () => { const a = int(2, 9), b = int(2, 9), c = int(5, 60) * k; return [`(${M}${a}) ${X} ${b} + ${c} = ?`, `(-${a})*${b}+${c}`]; },
    ],
    roots: [
      () => { const n = int(4, Math.min(60, 20 + 2 * g)); return [`${n}\u00b2 = ?`, `${n}*${n}`]; },
      () => { const n = int(4, Math.min(60, 20 + 2 * g)); return [`${R}${n * n} = ?`, `${R}${n * n}`]; },
      () => { const n = int(3, 15 + g), c = int(3, 40) * k; return [`${R}${n * n} + ${c} = ?`, `${R}${n * n}+${c}`]; },
      () => { const n = int(3, 12), c = int(3, 9 + 2 * g); return [`${R}${n * n} ${X} ${c} = ?`, `${R}${n * n}*${c}`]; },
      () => { const a = int(3, Math.min(20, 12 + g)), b = int(3, 12); return [`${a}\u00b2 + ${b}\u00b2 = ?`, `${a}*${a}+${b}*${b}`]; },
    ],
    circles: [() => genCircle(int, pick, k)],
  };
  const frac = (want, ds, count) => [() => genFraction(int, pick, k, want, ds, count)];
  const pct = (want, ps) => [() => genPercent(int, pick, k, want, ps)];
  const unit = group => [() => genMeasure(int, pick, 1, group)];
  const steps = {
    halves: frac(['partOf'], [2]), quarters: frac(['partOf'], [4], 'one'), thirds: frac(['partOf'], [3], 'one'), fifths: frac(['partOf'], [5, 6], 'one'), ninths: frac(['partOf'], [7, 8, 9], 'one'),
    parts: frac(['partOf'], [3, 4], 'many'), partsMore: frac(['partOf'], [5, 6, 7, 8, 9], 'many'), inWhole: frac(['inWhole']), wholeOne: frac(['whole'], 0, 'one'), whole: frac(['whole'], [3, 4, 5, 6, 7, 8, 9], 'many'),
    halfMore: frac(['halfMore'], [4, 6, 8]), mixParts: frac(['partOf', 'inWhole', 'whole', 'halfMore']),
    coins: unit('money'), change: unit('change'), length: unit('length'), weight: unit('weight'), time: unit('time'), mixUnits: unit('all'),
    pctHalf: pct(['of'], [50, 25]), pctTenth: pct(['of'], [10, 20]), pctMore: pct(['of'], [5, 15, 30, 40, 60, 75]), gain: pct(['off', 'gain'], [10, 20, 25, 50]), interest: pct(['interest']), mixPct: pct(['of', 'off', 'gain', 'interest']),
    bigPlus: [() => { const a = int(101, 799), b = int(101, 499); return [`How many are ${a} and ${b}?`, `${a}+${b}`]; }, () => { const a = int(101, 499), b = int(101, 499); return [`A horse cost $${a} and a cow $${b}. What did both cost?`, `${a}+${b}`, 'dollars']; }],
    bigMinus: [() => { const b = int(101, 499), a = b + int(21, 480); return pick([[`${a} less ${b} are how many?`, `${a}-${b}`], [`A farmer had ${a} sheep and sold ${b}. How many were left?`, `${a}-${b}`, 'sheep']]); }],
    bigTimes: kinds.times, bigDivide: kinds.divide, bigParts: [...frac(['partOf', 'whole', 'times']), ...frac(['partOf', 'whole', 'times']), ...pct(['of', 'off', 'gain'])],
  };
  const mixed = Object.keys(kinds).filter(n => !BONUS.includes(n));
  for (;;) {
    const id = bonus || (own ? own[0] : pick(mixed)), list = steps[id] || kinds[id];
    const row = own && !bonus && id === 'row';
    const p = list && !row ? pick(list)() : genEasy(id, int, pick, own[3]);
    if (p) return { q: commas(p[0]), x: p[1], u: p[2] || '', lv, ...(p[3] ? { tr: p[3] } : {}) };
  }
}

// The quick trick for a missed problem (owner 2026-12-30: "show how to split the number up"),
// worked out in code from its expression: { key, steps } where key names the trick (mm.trick.*)
// and steps are math lines. null when the expression has no simple trick (it then shows the
// worked line only).
//   One idea everywhere (owner 2026-12-30): jump to an easy number you know, then fix the small
//   difference, always stopping at a ten on the way (64 - 4 = 60, 60 - 4 = 56; viaTen.js).
//   Plus and minus, negatives too: sumSteps.js.
//   a x b: x9 is x10 minus one lot, x5 is half of x10, x4 is double twice, 7 x 8 starts from the
//   square 7 x 7 and adds a lot, 19 x 6 rounds up to 20 x 6 and takes 6 off, else split into tens and
//   ones. a / b: ten lots, or the square for 6 to 8, then add or take away one lot at a time (div). With a negative the same trick runs without signs, then a line
//   puts the sign back.
//   Several operations: one at a time in the order of operations; easy ones (times facts with a
//   factor under 6, sums within 20) stay one line.
import { exprTree } from './exprTree.js';
import { sumSteps } from './sumSteps.js';
import { viaTen } from './viaTen.js';
import { signed } from './signed.js';

const M = '\u2212', X = '\u00d7', D = '\u00f7';
const f = n => n.toLocaleString('en-US');

function mul(a, b) {
  const [big, small] = a >= b ? [a, b] : [b, a];
  if (small < 3 || big === 10 || small === 10) return null;
  if (big === 9 || small === 9) { const o = big === 9 ? small : big; return { key: 'nine', steps: [`10 ${X} ${o} = ${f(10 * o)}`, `${f(10 * o)} ${M} ${o} = ${f(9 * o)}`] }; }
  if (small === 5) return { key: 'five', steps: [`10 ${X} ${big} = ${f(10 * big)}`, `${f(10 * big)} ${D} 2 = ${f(5 * big)}`] };
  if (small === 4) return { key: 'double', steps: [`2 ${X} ${big} = ${f(2 * big)}`, `2 ${X} ${f(2 * big)} = ${f(4 * big)}`] };
  // 6, 7, 8 (and 11 x 12, 12 x 13): the square, then one lot more at a time
  if (small >= 6 && small <= 12 && big - small <= (big > 10 ? 1 : 2) && (big !== small || big > 10)) {
    if (big === small) return { key: 'split', steps: [`${small} ${X} 10 = ${small * 10}`, `${small} ${X} ${small - 10} = ${small * (small - 10)}`, `${small * 10} + ${small * (small - 10)} = ${small * small}`] };
    const steps = [`${small} ${X} ${small} = ${small * small}`];
    for (let v = small * small; v < small * big; v += small) steps.push(`${v} + ${small} = ${v + small}`);
    return { key: 'square', steps };
  }
  const o = big % 10, t = big - o;
  // 18, 19, 28, 29 ...: round up, then take the extra off
  if (big > 10 && o >= 8) { const e = 10 - o; return { key: 'round', steps: [`${f(t + 10)} ${X} ${f(small)} = ${f((t + 10) * small)}`, `${f((t + 10) * small)} ${M} ${f(e * small)} = ${f(big * small)}`] }; }
  if (big > 10 && o) return { key: 'split', steps: [`${small} ${X} ${f(t)} = ${f(small * t)}`, `${small} ${X} ${o} = ${f(small * o)}`, `${f(small * t)} + ${f(small * o)} = ${f(small * big)}`] };
  if (big >= 6 && big <= 8 && big !== small) return { key: 'split', steps: [`${small} ${X} 5 = ${small * 5}`, `${small} ${X} ${big - 5} = ${small * (big - 5)}`, `${small * 5} + ${small * (big - 5)} = ${small * big}`] };
  return null;
}

// a / b (owner 2026-12-30: "8 x 10 is 80, then 80 minus 8 is 72"): start from ten lots of b, or
// half of that for 5 lots, or tens of lots for a big answer, then add or take away one lot at a
// time (never more than two) until the number is reached. Small answers (3 or less) keep the
// times fact.
function div(a, b) {
  const q = a / b;
  if (!Number.isInteger(q) || q < 4) return { key: 'div', steps: [`${f(b)} ${X} ? = ${f(a)}`, `${f(b)} ${X} ${f(q)} = ${f(a)}`] };
  // 56 / 8, 42 / 6: the square of the divisor, one lot away
  if (b >= 6 && b <= 8 && q >= 6 && q <= 8 && Math.abs(q - b) <= 1) {
    const sq = `${b} ${X} ${b} = ${b * b}`, last = `${f(a)} ${D} ${b} = ${q}`;
    return { key: 'square', steps: q === b ? [sq, last] : [sq, `${b * b} ${q > b ? '+' : M} ${b} = ${a}`, last] };
  }
  const m = Math.max(5, Math.round(q / 5) * 5);
  const steps = [`${f(b)} ${X} 10 = ${f(10 * b)}`];
  if (m === 5) steps.push(`${f(10 * b)} ${D} 2 = ${f(5 * b)}`);
  else if (m % 10 === 5) {
    // 15, 25 ... lots: the tens of lots, half of ten lots, then both together
    if (m > 15) steps.push(`${f(10 * b)} ${X} ${(m - 5) / 10} = ${f((m - 5) * b)}`);
    steps.push(`${f(10 * b)} ${D} 2 = ${f(5 * b)}`, `${f((m - 5) * b)} + ${f(5 * b)} = ${f(m * b)}`);
  }
  else if (m !== 10) steps.push(`${f(10 * b)} ${X} ${m / 10} = ${f(m * b)}`);
  let v = m * b;
  for (let k = m; k !== q; k += q > k ? 1 : -1) { const next = q > k ? v + b : v - b; steps.push(`${f(v)} ${q > k ? '+' : M} ${f(b)} = ${f(next)}`); v = next; }
  steps.push(`${f(a)} ${D} ${f(b)} = ${f(q)}`);
  return { key: 'divTen', steps };
}

function timesSteps(op, a, b, whole) {
  const p = Math.abs(a), q = Math.abs(b), v = op === '*' ? a * b : a / b;
  const line = `${a < 0 ? `(${signed(a)})` : f(a)} ${op === '*' ? X : D} ${b < 0 ? `(${signed(b)})` : f(b)} = ${signed(v)}`;
  const easy = op === '*' ? Math.min(p, q) < 6 && Math.max(p, q) <= 10 : q <= 10 && p / q <= 10;
  const tr = !whole && easy ? null : op === '*' ? mul(p, q) : div(p, q);
  if (tr) tr.steps = viaTen(tr.steps, MAX_LINES);
  if (!tr) return { key: null, steps: [line] };
  return { key: tr.key, steps: a < 0 || b < 0 || tr.steps.at(-1).split(' = ')[1] !== signed(v) ? [...tr.steps, line] : tr.steps };
}

// more lines than this and the sums of a long problem go back to one line each
const MAX_LINES = 9;

export function trickFor(x, plain = false) {
  const tree = exprTree(x);
  if (tree.n !== undefined) return null;
  const whole = tree.l.n !== undefined && tree.r.n !== undefined;
  const steps = [], keys = [];
  let bad = false;
  const run = t => {
    if (t.n !== undefined) return t.n;
    // the order the worked line uses: a times or divide on the right before a plus or minus on the left
    const swap = '+-'.includes(t.op) && '*/'.includes(t.r.op || '?') && !'*/'.includes(t.l.op || '?');
    let a, b;
    if (swap) { b = run(t.r); a = run(t.l); } else { a = run(t.l); b = run(t.r); }
    const v = t.op === '+' ? a + b : t.op === '-' ? a - b : t.op === '*' ? a * b : a / b;
    if (bad || !Number.isInteger(v)) { bad = true; return 0; }
    const part = '+-'.includes(t.op) ? sumSteps(a, t.op === '+' ? b : -b, whole, plain) : timesSteps(t.op, a, b, whole);
    steps.push(...part.steps);
    keys.push(part.key);
    return v;
  };
  run(tree);
  if (bad || (whole && steps.length < 2)) return null;
  if (!plain && !whole && steps.length > MAX_LINES) return trickFor(x, true);
  // the last operation names the trick when it is the only one that needed one
  const named = keys.filter(Boolean);
  return { key: named.length === 1 && (whole || keys.at(-1)) ? named[0] : 'steps', steps };
}

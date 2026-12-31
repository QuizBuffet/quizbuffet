// The quick trick for a missed problem (owner 2026-12-30: "show how to split the number up"),
// worked out in code from its expression: { key, steps } where key names the trick (mm.trick.*)
// and steps are math lines. null when the expression has no simple trick (it then shows the
// worked line only).
//   One idea everywhere (owner 2026-12-30): jump to an easy number you know, then fix the small
//   difference, always stopping at a ten on the way (64 - 4 = 60, 60 - 4 = 56; viaTen.js).
//   Plus and minus, negatives too: sumSteps.js.
//   a x b: x9 is x10 minus one lot, x4 is double twice, 7 x 8 starts from the
//   square 7 x 7 and adds a lot, 19 x 6 rounds up to 20 x 6 and takes 6 off, else split into tens and
//   ones. a / b: the lots you know, then one lot at a time (div). Squares and roots: square, root. With a negative the same trick runs without signs, then a line
//   puts the sign back.
//   Several operations: one at a time in the order of operations; easy ones (times facts with a
//   factor under 6, sums within 20) stay one line.
import { exprTree } from './exprTree.js';
import { smallPlus } from './smallPlus.js';
import { sumSteps } from './sumSteps.js';
import { hasTimes } from './hasTimes.js';
import { viaTen } from './viaTen.js';
import { negTen } from './negTen.js';
import { rowSteps } from './rowSteps.js';
import { signed } from './signed.js';

const M = '\u2212', X = '\u00d7', D = '\u00f7';
const f = n => n.toLocaleString('en-US');

function mul(a, b) {
  const [big, small] = a >= b ? [a, b] : [b, a];
  if (small < 3 || (small === 5 && big <= 10) || big === 10 || small === 10) return null;
  if (big === 9 || small === 9) { const o = big === 9 ? small : big; return { key: 'nine', steps: [`10 ${X} ${o} = ${f(10 * o)}`, `${f(10 * o)} ${M} ${o} = ${f(9 * o)}`] }; }
  if (small === 4) return { key: 'double', steps: [`2 ${X} ${big} = ${f(2 * big)}`, `2 ${X} ${f(2 * big)} = ${f(4 * big)}`] };
  if (big === small && big > 10) return square(big);
  // 6, 7, 8 (and 11 x 12, 12 x 13): the square, then one lot more at a time
  if (small >= 6 && small <= 12 && big - small <= (big > 10 ? 1 : 2) && big !== small) {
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

// a / b (owner 2026-12-30: start from the lots you know, then add or take away one lot; 91 / 7 is
// 7 x 11 = 77, 84, 91, so 13; never more than MAX_LINES lines). The lots to start from:
//   the square for 6 to 8 one lot away, 11 lots for 11 to 13 of a one-digit number, 5 or 10 lots up to 12, a round number of lots just above (19, 28 ...), else the tens of lots,
//   then what is left (376 / 8: 8 x 40 = 320, 56 left, 56 / 8 = 7, 40 + 7 = 47).
function div(a, b) {
  const q = a / b, end = `${f(a)} ${D} ${f(b)} = ${f(q)}`;
  if (q < 4 || (b < 6 && q < 10)) return { key: 'div', steps: [`${f(b)} ${X} ? = ${f(a)}`, `${f(b)} ${X} ${f(q)} = ${f(a)}`] };
  const lots = n => `${f(b)} ${X} ${f(n)} = ${f(b * n)}`;
  // walks from n lots to q lots, one lot at a time
  const walk = (key, n) => {
    const steps = [lots(n)];
    for (let v = n; v !== q; v += Math.sign(q - v)) steps.push(`${f(v * b)} ${q > v ? '+' : M} ${f(b)} = ${f((v + Math.sign(q - v)) * b)}`);
    // the last line says how many lots that makes: 48 / 6 = 10 - 2 = 8
    return { key, steps: [...steps, q === n ? end : `${f(a)} ${D} ${f(b)} = ${f(n)} ${q > n ? '+' : M} ${Math.abs(q - n)} = ${f(q)}`] };
  };
  if (b >= 6 && b <= 8 && q >= 6 && q <= 8 && Math.abs(q - b) <= 1) return walk('square', b);
  if (q <= 7) return walk('lots', 5);
  if (b < 10 && q >= 11 && q <= 13) return walk('lots', 11);
  if (q <= 12) return walk('divTen', 10);
  const o = q % 10, t = q - o;
  if (!o) return { key: 'lots', steps: [lots(q), end] };
  if (o >= 8) return walk('lots', t + 10);
  return { key: 'lots', steps: [lots(t), `${f(a)} ${M} ${f(t * b)} = ${f(o * b)}`, `${f(o * b)} ${D} ${f(b)} = ${o}`, `${f(t)} + ${o} = ${f(q)}`] };
}

// a square of 11 and up: take some off one side and give it to the other so one is a round ten, then
// add that number's own square (13 x 13 = 10 x 16 + 3 x 3)
function square(n) {
  const d = n % 10 <= 5 ? n % 10 : 10 - (n % 10), lo = n - d, hi = n + d;
  if (!d) return null;
  return { key: 'sqten', steps: [`${f(lo)} ${X} ${f(hi)} = ${f(lo * hi)}`, `${d} ${X} ${d} = ${d * d}`, `${f(lo * hi)} + ${d * d} = ${f(n * n)}`] };
}

// a square root: the tens around it, then its last digit leaves two numbers to try, and the middle
// (15 x 15) says which (owner 2026-12-30). short: the same in two lines, inside a longer problem.
function root(v, short) {
  const n = Math.sqrt(v), sq = m => `${m} ${X} ${m} = ${f(m * m)}`, end = `\u221a${f(v)} = ${n}`;
  if (n <= 12 || n % 10 === 0) return { key: 'root', steps: [sq(n), end] };
  const lo = n - (n % 10), hi = lo + 10, mid = lo + 5, o = n % 10;
  const two = o === 5 ? `${n}` : `${lo + Math.min(o, 10 - o)} or ${lo + Math.max(o, 10 - o)}`;
  const between = `${sq(lo)} and ${sq(hi)}`, ends = `ends in ${v % 10}: try ${two}`;
  if (short) return { key: 'root', steps: [`${f(v)} is between ${lo} ${X} ${lo} and ${hi} ${X} ${hi} and ${ends}`, `${sq(n)}, so ${end}`] };
  const which = o === 5 ? [] : [`${sq(mid)} is too ${o < 5 ? `big, so ${n}` : `small, so ${n}`}`];
  return { key: 'root', steps: [between, `${f(v)} ${ends}`, ...which, sq(n), end] };
}

function timesSteps(op, a, b, whole, plain) {
  const p = Math.abs(a), q = Math.abs(b), v = op === '*' ? a * b : a / b;
  const line = `${a < 0 ? `(${signed(a)})` : f(a)} ${op === '*' ? X : D} ${b < 0 ? `(${signed(b)})` : f(b)} = ${signed(v)}`;
  const easy = op === '*' ? Math.min(p, q) < 6 && Math.max(p, q) <= 10 : q <= 10 && p / q <= 10;
  const tr = plain || (!whole && easy) ? null : op === '*' ? mul(p, q) : div(p, q);
  // the sign line needs a place too: a trick already full becomes the times fact
  if (tr && op === '/' && (a < 0 || b < 0) && tr.steps.length >= MAX_LINES) tr.steps = [`${f(q)} ${X} ${f(p / q)} = ${f(p)}`, `${f(p)} ${D} ${f(q)} = ${f(p / q)}`];
  if (tr) tr.steps = viaTen(tr.steps, MAX_LINES - (a < 0 || b < 0 ? 1 : 0));
  if (!tr) return { key: null, steps: [line] };
  return { key: tr.key, steps: a < 0 || b < 0 || tr.steps.at(-1).split(' = ').at(-1) !== signed(v) ? [...tr.steps, line] : tr.steps };
}

// never more lines than this (owner 2026-12-30: "never more than 4 to 5 steps"); a longer trick
// falls back to one line for its easier parts. A book problem with more than six numbers
// in a row takes two or three of them on each line (rowSteps.js).
const MAX_LINES = 5;

function build(tree, whole, plainTimes, plainSums) {
  const steps = [], keys = [];
  let bad = false;
  const run = t => {
    if (t.n !== undefined) return t.n;
    if (t.root) {
      const v = run(t.r), r = root(v, !whole);
      if (!Number.isInteger(Math.sqrt(v))) { bad = true; return 0; }
      steps.push(...r.steps);
      keys.push(r.key);
      return Math.sqrt(v);
    }
    // the order the worked line uses: a times or divide on the right before a plus or minus on the left
    const swap = '+-'.includes(t.op) && '*/'.includes(t.r.op || '?') && !hasTimes(t.l);
    let a, b;
    if (swap) { b = run(t.r); a = run(t.l); } else { a = run(t.l); b = run(t.r); }
    const v = t.op === '+' ? a + b : t.op === '-' ? a - b : t.op === '*' ? a * b : a / b;
    if (bad || !Number.isInteger(v)) { bad = true; return 0; }
    const part = '+-'.includes(t.op) ? sumSteps(a, t.op === '+' ? b : -b, whole, plainSums) : timesSteps(t.op, a, b, whole, plainTimes);
    steps.push(...part.steps);
    keys.push(part.key);
    return v;
  };
  run(tree);
  if (bad || (whole && steps.length < 2)) return null;
  // the last operation names the trick when it is the only one that needed one
  const named = keys.filter(Boolean);
  return { key: named.length === 1 && (whole || keys.at(-1)) ? named[0] : 'steps', steps: negTen(steps.filter((s, i) => i === steps.length - 1 || steps.indexOf(s) === i), MAX_LINES) };
}

export function trickFor(x) {
  const small = smallPlus(x);
  if (small !== undefined) return small;
  const tree = exprTree(x);
  if (tree.n !== undefined) return null;
  const whole = tree.root ? tree.r.n !== undefined : tree.l.n !== undefined && tree.r.n !== undefined;
  // with a number over 12 to multiply, the times part is the hard one and keeps its lines
  const big = /\*/.test(x) && (x.match(/\d+/g) || []).some(n => n > 12 && n % 10);
  const tries = whole ? [[0, 0]] : [[0, 0], ...(big ? [[0, 1], [1, 0]] : [[1, 0], [0, 1]]), [1, 1]];
  let last = null;
  for (const [pt, ps] of tries) { last = build(tree, whole, pt, ps); if (!last || last.steps.length <= MAX_LINES) return last; }
  return rowSteps(x, MAX_LINES) || last;
}

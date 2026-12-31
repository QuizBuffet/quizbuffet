// The quick trick for a missed problem (owner 2026-12-30: "show how to split the number up"),
// worked out in code from its expression: { key, steps } where key names the trick (mm.trick.*)
// and steps are math lines. null when the expression needs no trick (it then shows the worked line
// only). The rules are the owner's review of 4,058 questions against Ray's book (2026-12-30):
//   the easy case first (a pair that cancels, a round number, a double, by 2, by 10); the tens first,
//   then the ones; times from a x5 or x10 fact; no line uses the answer before it is worked out, carries
//   across a hundred or needs more than the 12 x 12 table; numbers are never shifted in brackets.
// Plus and minus: sumSteps.js. Times: mulSteps.js. Divide: divSteps.js. Several operations: one at a
// time in the order of operations, where the easy ones stay one line.
import { cancelRow } from './cancelRow.js';
import { divLine } from './divLine.js';
import { divSteps } from './divSteps.js';
import { exprTree } from './exprTree.js';
import { hasTimes } from './hasTimes.js';
import { mulLine } from './mulLine.js';
import { mulSteps } from './mulSteps.js';
import { rowSteps } from './rowSteps.js';
import { signed } from './signed.js';
import { smallPlus } from './smallPlus.js';
import { sumSteps } from './sumSteps.js';

const X = '\u00d7', D = '\u00f7';
const f = n => n.toLocaleString('en-US');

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
  const p = Math.abs(a), q = Math.abs(b), v = op === '*' ? a * b : a / b, neg = a < 0 || b < 0;
  const sign = `${a < 0 ? `(${signed(a)})` : f(a)} ${op === '*' ? X : D} ${b < 0 ? `(${signed(b)})` : f(b)} = ${signed(v)}`;
  const easy = op === '*' ? Math.min(p, q) < 6 && Math.max(p, q) <= 10 : q <= 10 && p / q <= 10;
  const tr = plain || (!whole && easy) ? null : op === '*' ? mulSteps(p, q) : divSteps(p, q);
  if (tr) return { key: tr.key, steps: neg ? [...tr.steps, sign] : tr.steps };
  const line = op === '*' ? mulLine(p, q) : divLine(p, q);
  return { key: null, steps: !neg ? [line] : line.includes(', so ') ? [line, sign] : [sign] };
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
  if (bad || (whole && steps.length < 2 && !keys[0])) return null;
  // the last operation names the trick when it is the only one that needed one
  const named = keys.filter(Boolean);
  return { key: named.length === 1 && (whole || keys.at(-1)) ? named[0] : 'steps', steps: steps.filter((s, i) => i === steps.length - 1 || steps.indexOf(s) === i) };
}

export function trickFor(x) {
  const small = smallPlus(x);
  if (small !== undefined) return small;
  const gone = cancelRow(x);
  if (gone) {
    const left = trickFor(gone.x), one = /^\d+$/.test(gone.x);
    const more = one ? [`${gone.x} is left`] : left ? left.steps : rowSteps(gone.x, 3).steps;
    if (more.length < MAX_LINES) return { key: 'cancel', steps: [gone.line, ...more] };
  }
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

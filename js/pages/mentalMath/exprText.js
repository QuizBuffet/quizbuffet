// A problem's worked line, step by step (owner 2026-12-30: the line must work the problem out, not
// just restate it): each step does one operation in the order of operations (brackets first, then
// times and divide, then plus and minus, left to right) and the line shows every stage, as in
// "(−4) × 8 + 30 = −32 + 30 = −2". Built from the problem's own expression, so it covers every book
// problem and every generated one. Math signs × ÷ −; U+2212 is the minus sign, not a dash.
import { evalExpr } from './evalExpr.js';

const PREC = { '+': 1, '-': 1, '*': 2, '/': 2 };
const SIGN = { '+': '+', '-': '\u2212', '*': '\u00d7', '/': '\u00f7' };

function parse(src) {
  const s = String(src).replace(/\s+/g, '');
  let i = 0;
  const atom = () => {
    if (s[i] === '-') { i += 1; const a = atom(); return a.n !== undefined ? { n: -a.n } : { op: '-', l: { n: 0 }, r: a, neg: true }; }
    if (s[i] === '(') { i += 1; const v = sum(); i += 1; return v; }
    const m = /^\d+/.exec(s.slice(i)); i += m[0].length; return { n: Number(m[0]) };
  };
  const prod = () => { let v = atom(); while (s[i] === '*' || s[i] === '/') { const op = s[i++]; v = { op, l: v, r: atom() }; } return v; };
  function sum() { let v = prod(); while (s[i] === '+' || s[i] === '-') { const op = s[i++]; v = { op, l: v, r: prod() }; } return v; }
  return sum();
}

const num = (n, first) => (n < 0 ? (first ? `\u2212${Math.abs(n).toLocaleString('en-US')}` : `(\u2212${Math.abs(n).toLocaleString('en-US')})`) : n.toLocaleString('en-US'));

function show(t, first = true) {
  if (t.n !== undefined) return num(t.n, first);
  if (t.neg) return `\u2212(${show(t.r)})`;
  const p = PREC[t.op];
  const l = t.l.op && PREC[t.l.op] < p ? `(${show(t.l)})` : show(t.l, first && p === 1);
  const r = t.r.op && (PREC[t.r.op] < p || (PREC[t.r.op] === p && (t.op === '-' || t.op === '/'))) ? `(${show(t.r)})` : show(t.r, false);
  return `${l} ${SIGN[t.op]} ${r}`;
}

// does one operation: the first one, in the order of operations, whose two sides are numbers
function step(t) {
  if (t.n !== undefined) return t;
  if (t.l.n !== undefined && t.r.n !== undefined) {
    const a = t.l.n, b = t.r.n;
    return { n: t.op === '+' ? a + b : t.op === '-' ? a - b : t.op === '*' ? a * b : a / b };
  }
  const deeper = x => x.n === undefined;
  // times and divide before plus and minus: step a side that is a product first
  if (PREC[t.op] === 1 && deeper(t.r) && PREC[t.r.op] === 2 && !(deeper(t.l) && PREC[t.l.op] === 2)) return { ...t, r: step(t.r) };
  if (deeper(t.l)) return { ...t, l: step(t.l) };
  return { ...t, r: step(t.r) };
}

export function exprText(x) {
  let t = parse(x);
  const stages = [show(t)];
  for (let k = 0; k < 20 && t.n === undefined; k += 1) { t = step(t); stages.push(show(t)); }
  if (t.n === undefined || t.n !== evalExpr(x)) return `${show(parse(x))} = ${num(evalExpr(x), true)}`;
  return stages.join(' = ');
}

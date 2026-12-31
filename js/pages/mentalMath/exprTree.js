// An expression as a tree of single operations: { n } for a number, { op, l, r } for an operation
// ({ root: true, r } is a square root, { neg: true } marks a minus in front of a bracket). Read by exprText.js and trickFor.js.
export function exprTree(src) {
  const s = String(src).replace(/\s+/g, '');
  let i = 0;
  const atom = () => {
    if (s[i] === '-') { i += 1; const a = atom(); return a.n !== undefined ? { n: -a.n } : { op: '-', l: { n: 0 }, r: a, neg: true }; }
    if (s[i] === '√') { i += 1; return { op: '√', root: true, r: atom() }; }
    if (s[i] === '(') { i += 1; const v = sum(); i += 1; return v; }
    const m = /^\d+/.exec(s.slice(i)); i += m[0].length; return { n: Number(m[0]) };
  };
  const prod = () => { let v = atom(); while (s[i] === '*' || s[i] === '/') { const op = s[i++]; v = { op, l: v, r: atom() }; } return v; };
  function sum() { let v = prod(); while (s[i] === '+' || s[i] === '-') { const op = s[i++]; v = { op, l: v, r: prod() }; } return v; }
  return sum();
}

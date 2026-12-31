// Evaluates a problem's expression ("13-(2+3)", "4*3+2", "36/6") with a small parser, never
// eval(): only whole numbers, + - * /, a leading minus ("-4+9", "(-3)*5"), a square root ("√144") and parentheses. Returns NaN for anything else. Shared by
// the build (which refuses a problem whose answer is not a whole number) and the browser.
export function evalExpr(src) {
  const s = String(src).replace(/\s+/g, '');
  let i = 0;
  const num = () => { const m = /^\d+/.exec(s.slice(i)); if (!m) return NaN; i += m[0].length; return Number(m[0]); };
  const atom = () => {
    if (s[i] === '-') { i += 1; return -atom(); }
    if (s[i] === '√') { i += 1; return Math.sqrt(atom()); }
    if (s[i] === '(') { i += 1; const v = sum(); if (s[i] !== ')') return NaN; i += 1; return v; }
    return num();
  };
  const prod = () => {
    let v = atom();
    while (s[i] === '*' || s[i] === '/') { const op = s[i++]; const r = atom(); v = op === '*' ? v * r : v / r; }
    return v;
  };
  function sum() {
    let v = prod();
    while (s[i] === '+' || s[i] === '-') { const op = s[i++]; const r = prod(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  const v = sum();
  return i === s.length && Number.isFinite(v) ? v : NaN;
}

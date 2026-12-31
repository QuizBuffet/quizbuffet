// A long row of plus and minus (more numbers than there are lines) as a running total that takes two
// or three numbers on each line, the way the book says it: "Three and six are nine, and four are
// thirteen". null when the expression is not such a row or a line would go below zero.
const M = '\u2212';

export function rowSteps(x, max) {
  // the sum of one row less the sum of another: each row on its own line
  const two = /^\((\d+(?:\+\d+)+)\)-\((\d+(?:\+\d+)+)\)$/.exec(x);
  if (two) {
    const [a, b] = two.slice(1).map(r => r.split('+').map(Number).reduce((s, n) => s + n, 0));
    return { key: 'steps', steps: [`${two[1].replace(/\+/g, ' + ')} = ${a}`, `${two[2].replace(/\+/g, ' + ')} = ${b}`, `${a} ${M} ${b} = ${a - b}`] };
  }
  if (!/^\d+([+-]\d+)+$/.test(x)) return null;
  const parts = x.match(/[+-]?\d+/g).map(Number), rest = parts.slice(1), per = Math.ceil(rest.length / max);
  const steps = [];
  let v = parts[0];
  for (let i = 0; i < rest.length; i += per) {
    const now = rest.slice(i, i + per);
    let w = v;
    for (const n of now) { w += n; if (w < 0) return null; }
    steps.push(`${v} ${now.map(n => `${n < 0 ? M : '+'} ${Math.abs(n)}`).join(' ')} = ${w}`);
    v = w;
  }
  return { key: 'steps', steps };
}

// The quick trick for a missed problem (owner 2026-12-30: "show how to split the number up"),
// worked out in code from its expression: { key, steps } where key names the trick (mm.trick.*)
// and steps are math lines. null when the expression has no simple trick (it then shows the
// worked line only).
//   a + b crossing a ten: make the ten first (8 + 2 = 10, 10 + 3 = 13); two two-digit numbers: add
//   the tens, then the ones. a - b: take away down to the ten first, or the tens then the ones.
//   a x b: x9 is x10 minus one lot, x5 is half of x10, x4 is double twice, a factor over 10 is
//   split into tens and ones, 6/7/8 split into 5 and the rest. a / b: think of the times fact.
//   A chain of + and - without brackets: one step at a time.
const M = '\u2212', X = '\u00d7', D = '\u00f7';
const f = n => n.toLocaleString('en-US');

function add(a, b) {
  if (b > a) [a, b] = [b, a];
  if (b >= 10 && a >= 10) { const t = b - (b % 10), o = b % 10; return o ? { key: 'tens', steps: [`${f(a)} + ${f(t)} = ${f(a + t)}`, `${f(a + t)} + ${o} = ${f(a + b)}`] } : null; }
  const up = 10 - (a % 10);
  if (b > up && up < 10) return { key: 'ten', steps: [`${f(a)} + ${up} = ${f(a + up)}`, `${f(a + up)} + ${b - up} = ${f(a + b)}`] };
  return null;
}

function sub(a, b) {
  if (b >= 10) { const t = b - (b % 10), o = b % 10; return o ? { key: 'tens', steps: [`${f(a)} ${M} ${f(t)} = ${f(a - t)}`, `${f(a - t)} ${M} ${o} = ${f(a - b)}`] } : null; }
  const down = a % 10;
  if (b > down && down > 0) return { key: 'down', steps: [`${f(a)} ${M} ${down} = ${f(a - down)}`, `${f(a - down)} ${M} ${b - down} = ${f(a - b)}`] };
  return null;
}

function mul(a, b) {
  if (a === 9 || b === 9) { const o = a === 9 ? b : a; return { key: 'nine', steps: [`10 ${X} ${o} = ${f(10 * o)}`, `${f(10 * o)} ${M} ${o} = ${f(9 * o)}`] }; }
  if (a === 5 || b === 5) { const o = a === 5 ? b : a; return { key: 'five', steps: [`10 ${X} ${o} = ${f(10 * o)}`, `${f(10 * o)} ${D} 2 = ${f(5 * o)}`] }; }
  if (a === 4 || b === 4) { const o = a === 4 ? b : a; return { key: 'double', steps: [`2 ${X} ${o} = ${f(2 * o)}`, `2 ${X} ${f(2 * o)} = ${f(4 * o)}`] }; }
  const [big, small] = a >= b ? [a, b] : [b, a];
  if (big > 10 && big % 10) { const t = big - (big % 10), o = big % 10; return { key: 'split', steps: [`${small} ${X} ${f(t)} = ${f(small * t)}`, `${small} ${X} ${o} = ${f(small * o)}`, `${f(small * t)} + ${f(small * o)} = ${f(small * big)}`] }; }
  if (big >= 6 && big <= 8 && small > 1) return { key: 'split', steps: [`${small} ${X} 5 = ${f(small * 5)}`, `${small} ${X} ${big - 5} = ${f(small * (big - 5))}`, `${f(small * 5)} + ${f(small * (big - 5))} = ${f(small * big)}`] };
  return null;
}

export function trickFor(x) {
  const s = String(x).replace(/\s+/g, '');
  let m = /^(\d+)([+\-*/])(\d+)$/.exec(s);
  if (m) {
    const a = Number(m[1]), b = Number(m[3]);
    if (m[2] === '+') return add(a, b);
    if (m[2] === '-') return sub(a, b);
    if (m[2] === '*') return mul(a, b);
    if (b) return { key: 'div', steps: [`${f(b)} ${X} ? = ${f(a)}`, `${f(b)} ${X} ${f(a / b)} = ${f(a)}`] };
    return null;
  }
  if (!/^\d+([+-]\d+){2,}$/.test(s)) return null;
  const nums = s.split(/(?=[+-])/);
  let run = Number(nums[0]);
  const steps = [];
  for (const n of nums.slice(1)) { const v = Number(n.slice(1)), next = n[0] === '+' ? run + v : run - v; steps.push(`${f(run)} ${n[0] === '+' ? '+' : M} ${f(v)} = ${f(next)}`); run = next; }
  return { key: 'steps', steps };
}

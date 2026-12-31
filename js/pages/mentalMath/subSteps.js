// a - b in the head (a at least b), as math lines (owner's review, 2026-12-30): 52 - 28 is 52 - 20 = 32,
// 32 - 8 = 24. A number one under a ten (or two under a hundred) is rounded and fixed after; no line
// borrows across a hundred. One line back means it needs no trick.
const M = '\u2212';

export function subSteps(a, b) {
  const steps = [];
  let cur = a, rest = b;
  const go = n => { steps.push(`${cur} ${M} ${n} = ${cur - n}`); cur -= n; rest -= n; };
  const near = up => { steps.push(`${cur} ${M} ${rest + up} = ${cur - rest - up}`, `${cur - rest - up} + ${up} = ${cur - rest}`); return steps; };
  const up = 100 - (b % 100);
  if (b > 9 && up <= 2 && a >= b + up) return near(up);
  if (rest >= 100) go(rest - (rest % 100));
  if (!rest) return steps.length ? steps : [`${cur} ${M} 0 = ${cur}`];
  const o = cur % 10, c = cur % 100, ro = rest % 10, rt = rest - ro;
  if (rest < 10) { if (o && rest > o) go(o); go(rest); return steps; }
  if (c >= rest) {
    if (!ro || cur === rest) { go(rest); return steps; }
    if (ro === 9 && o !== 9) return near(1);
    go(rt); go(rest); return steps;
  }
  // past the hundred
  if (!c) { if (rt) go(rt); if (rest) go(rest); return steps; }
  if (c < 10 || !o) { go(c); go(rest); return steps; }
  if (o === ro) { go(o); go(rt); return steps; }
  const tens = cur - o - rt;
  steps.push(`${cur - o} ${M} ${rt} = ${tens}`, `${tens} + ${o} = ${tens + o}`);
  if (ro) steps.push(`${tens + o} ${M} ${ro} = ${cur - rest}`);
  return steps;
}

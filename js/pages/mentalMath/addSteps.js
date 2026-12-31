// a + b in the head, as math lines (owner's review, 2026-12-30): the tens first, then the ones; a number
// one under a ten (or two under a hundred) is rounded and fixed after; no line carries across a hundred
// and nothing is ever shifted between the two numbers. One line back means it needs no trick.
const M = '\u2212';

export function addSteps(a, b) {
  const steps = [];
  let cur = Math.max(a, b), rest = Math.min(a, b);
  const go = n => { steps.push(`${cur} + ${n} = ${cur + n}`); cur += n; rest -= n; };
  const near = (from, n, up) => { steps.push(`${from} + ${n + up} = ${from + n + up}`, `${from + n + up} ${M} ${up} = ${from + n}`); return steps; };
  const under = n => (n % 100 >= 98 ? 100 - (n % 100) : 0);
  if (rest > 9 && under(rest)) return near(cur, rest, under(rest));
  if (rest > 9 && under(cur)) return near(rest, cur, under(cur));
  if (rest >= 100) go(rest - (rest % 100));
  if (!rest) return steps.length ? steps : [`${cur} + 0 = ${cur}`];
  const o = cur % 10, c = cur % 100, ro = rest % 10, rt = rest - ro, gap = 100 - c;
  if (rest < 10) { if (o && rest > 10 - o) go(10 - o); go(rest); return steps; }
  if (!c || (c + rest < 100 && (!ro || !o))) { go(rest); return steps; }
  if (c + rest < 100) {
    if (ro === 9 && c + rest < 99) return near(cur, rest, 1);
    if (o === 9 && !steps.length && c + rest < 99) return near(rest, cur, 1);
    go(rt); go(rest); return steps;
  }
  // past the hundred
  if ((!o && !ro) || rest === gap || (!ro && rest <= 20)) { go(rest); return steps; }
  if (!ro) { steps.push(`${cur - o} + ${rest} = ${cur - o + rest}`, `${cur - o + rest} + ${o} = ${cur + rest}`); return steps; }
  if (gap < 10 || gap % 10 === 0 || rest - gap < 10) { go(gap); go(rest); return steps; }
  const tens = cur - o + rt;
  steps.push(`${cur - o} + ${rt} = ${tens}`, `${o} + ${ro} = ${o + ro}`, `${tens} + ${o + ro} = ${cur + rest}`);
  return steps;
}

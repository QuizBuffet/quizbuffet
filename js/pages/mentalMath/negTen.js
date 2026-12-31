// The last line of a trick with a negative, stopped at the ten when there is room for one more line:
// "−63 + 14 = −49" becomes "−63 + 13 = −50" and "−50 + 1 = −49".
const LINE = /^\u2212(\d+) \+ (\d+) = \u2212(\d+)$/;

export function negTen(steps, max) {
  const m = LINE.exec(steps.at(-1) || '');
  if (!m || steps.length < 2 || steps.length >= max) return steps;
  // the lines before it already found the answer without the sign
  if (steps.at(-2).split(' = ').at(-1) === m[3]) return steps;
  const a = Number(m[1]), b = Number(m[2]), o = a % 10;
  if (!o || b <= o || b % 10 === 0) return steps;
  const n = o + 10 * Math.floor((b - o) / 10);
  if (n === b) return steps;
  return [...steps.slice(0, -1), `\u2212${a} + ${n} = \u2212${a - n}`, `\u2212${a - n} + ${b - n} = \u2212${m[3]}`];
}

// The quick trick for one problem: { key, steps } or null. A problem's own trick (the levels) comes
// first; "In 1 apple there are 4 fourths: how many fourths in 8 apples?" (lesson XX) uses the book's
// printed solution, "In 1 apple there are 2 halves, and in 2 apples there are 2 times 2 halves"
// (owner 2026-12-30: use the book tricks, in the short equation style: 1 apple = 4 fourths, 8 x 4 = 32); anything else is worked out from the expression.
import { commas } from './commas.js';
import { trickFor } from './trickFor.js';

const PARTS = /^In 1 (\w+) there are (\d+) (\w+): how many \w+ in (\d+) \w+\?$/;

const say = tr => tr && { ...tr, steps: tr.steps.map(commas) };

export function problemTrick(p) {
  if (p.tr) return say(p.tr);
  const m = PARTS.exec(p.q);
  if (!m) return say(trickFor(p.x));
  const [, one, d, parts, n] = m;
  return { key: 'one', steps: [`1 ${one} = ${d} ${parts}`, `${n} \u00d7 ${d} = ${n * d}`] };
}

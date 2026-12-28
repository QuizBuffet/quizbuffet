import { money } from './money.js';

// The worked line for "$a split n ways", the way it is done in your head (owner 2026-12-28):
// 6 ways is a third then half, 4 ways is half then half again, 5 ways is a tenth then double,
// 3 ways splits $a into tens of three and the rest. a in whole dollars, so every step is exact.
export function splitHow(a, n, answer) {
  const v = { a: money(a * 100, true), n, answer: money(answer) };
  if (n === 6) return ['os.warm.howSplit6', { ...v, third: money((a / 3) * 100) }];
  if (n === 4) return ['os.warm.howSplit4', { ...v, half: money((a / 2) * 100) }];
  if (n === 5) return ['os.warm.howSplit5', { ...v, tenth: money(a * 10) }];
  const big = Math.floor(a / 30) * 30, rest = a - big;
  if (n !== 3 || !big || !rest) return ['os.warm.howSplit', v];
  return ['os.warm.howSplit3', { ...v, big: money(big * 100, true), rest: money(rest * 100, true), bigq: money((big / 3) * 100), restq: money((rest / 3) * 100) }];
}

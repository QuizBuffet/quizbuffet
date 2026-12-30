// Exercise I (Ruskin: fill a square with lines until it is one even grey): cells = darkness 0 to 1
// of each of the square's GRID x GRID cells, out = share of the ink outside the square.
// even: 1 when every cell is the same grey (spread of 10% or less forgiven), 0 at 70% spread;
// tone: the square must reach a light grey (30% dark) to count in full.
import { spread } from './spread.js';

export function toneScore(cells, out) {
  const { m, cv } = spread(cells);
  const even = 1 - Math.min(1, Math.max(0, cv - 0.1) / 0.6);
  const tone = Math.min(1, m / 0.3);
  const score = Math.round(100 * even * tone * (1 - Math.min(0.5, out * 2)));
  return { score, even, tone: m, out };
}

// Exercise X (Ruskin: five bands, each darker than the one beyond it): bands = for each of the five
// bands, darkest first, the darkness 0 to 1 of its cells from top to bottom. order: share of the
// four neighbours where the darker band really is darker (by 4 points); range: darkest minus
// lightest should reach 40 points; even: how flat each band is.
import { spread } from './spread.js';

export function bandScore(bands) {
  const means = bands.map(b => spread(b).m);
  let ok = 0;
  for (let i = 0; i < means.length - 1; i++) if (means[i] - means[i + 1] >= 0.04) ok += 1;
  const order = ok / (means.length - 1);
  const range = Math.min(1, Math.max(0, means[0] - means[means.length - 1]) / 0.4);
  const even = bands.reduce((s, b) => s + (1 - Math.min(1, Math.max(0, spread(b).cv - 0.1) / 0.6)), 0) / bands.length;
  const score = Math.round(100 * (0.5 * order + 0.25 * range + 0.25 * even));
  return { score, order, range, even, means };
}

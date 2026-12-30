// The rank for a best challenge score: index into MM.RANKS (0 Beginner up), the next rank's
// threshold (null at the top) and the share of the way there.
import { MM } from '../../data/mentalMath.js';

export function rankOf(best = 0) {
  let i = 0;
  while (i + 1 < MM.RANKS.length && best >= MM.RANKS[i + 1]) i += 1;
  const next = MM.RANKS[i + 1] ?? null;
  const pct = next === null ? 1 : (best - MM.RANKS[i]) / (next - MM.RANKS[i]);
  return { i, next, pct };
}

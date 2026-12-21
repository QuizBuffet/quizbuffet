// The best streak on this test, clean or with help, for the record card and the top bar.
import { getSuddenBest } from '../../../storage/getSuddenBest.js';

export function sdbBest(scope) {
  const b = getSuddenBest(scope);
  return { ...b, top: Math.max(b.clean, b.help) };
}

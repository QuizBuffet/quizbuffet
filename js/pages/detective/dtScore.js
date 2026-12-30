// The totals of the record: points (right without the hint), cases answered, right answers and
// hints used, over the cases given.
import { caseState } from './caseState.js';

export function dtScore(store, cases) {
  const s = { points: 0, closed: 0, right: 0, hints: 0, total: cases.length };
  for (const c of cases) {
    const st = caseState(store, c);
    if (st === 'new') continue;
    s.closed += 1;
    if (st !== 'wrong') s.right += 1;
    if (st === 'right') s.points += 1;
    if (store.c[c.id][1]) s.hints += 1;
  }
  return s;
}

// A fresh run: no streak, no hearts, one of each lifeline. log: one letter per answer
// (r right, m a miss a heart took, x the miss that ended it), drawn as "Run so far". status 'intro' shows the rules
// first; "Beat your record" starts straight at 'play'.
import { SD } from '../../../data/suddenDeath.js';

export function newRun(scope, timer, status = 'intro') {
  return {
    scope, status, timer: !!timer,
    streak: 0, chain: 0, hearts: 0, saved: 0, used: 0,
    life: Object.fromEntries(SD.LIFELINES.map(id => [id, 1])),
    seen: [], log: '', cur: null, pending: null, end: null, result: null,
  };
}

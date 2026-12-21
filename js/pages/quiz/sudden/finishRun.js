// Once per finished run: compares the streak with the stored best of its kind (clean: no
// heart broken and no lifeline used; otherwise with help), saves a new best, and sends
// sudden_death_end, and counts the run (qb_sudden_stats). Marks this history entry so a reload shows the same game-over screen.
import { getSuddenBest } from '../../../storage/getSuddenBest.js';
import { saveSuddenBest } from '../../../storage/saveSuddenBest.js';
import { trackEvent } from '../../../analytics/trackEvent.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { countSuddenStat } from '../../../storage/countSuddenStat.js';
import { saveRun } from './saveRun.js';

export function finishRun(run) {
  if (run.result) return run.result;
  const clean = run.used === 0 && run.saved === 0;
  const kind = clean ? 'clean' : 'help';
  const before = getSuddenBest(run.scope)[kind];
  const newRecord = run.streak > before;
  if (newRecord) saveSuddenBest(run.scope, kind, run.streak);
  run.result = { clean, newRecord };
  countSuddenStat(run.scope);
  saveRun(run);
  const { cert, domain } = splitStorageKey(run.scope);
  trackEvent('sudden_death_end', { cert, domain: domain === '__mix__' ? 'mix' : domain, streak: run.streak, clean });
  try { history.replaceState({ ...(history.state || {}), sdOver: 1 }, ''); } catch (_) {}
  return run.result;
}

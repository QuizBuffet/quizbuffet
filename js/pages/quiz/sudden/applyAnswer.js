// Scores one answer on the run. Right: streak +1, and every SD.HEART_EVERY in a row earns a
// heart (up to SD.HEART_MAX). Wrong (or time up, chosen ''): a heart takes the miss and the run
// goes on after the explanation, else the run is over. Returns 'right', 'heart', 'saved' or 'over'.
import { SD } from '../../../data/suddenDeath.js';

export function applyAnswer(run, q, chosen) {
  const k = run.cur.k;
  run.cur = null;
  const log = run.log || '';
  if (chosen === q.correct) {
    run.log = `${log}r`;
    run.streak += 1;
    run.chain += 1;
    if (run.chain < SD.HEART_EVERY) return 'right';
    run.chain = 0;
    if (run.hearts >= SD.HEART_MAX) return 'right';
    run.hearts += 1;
    return 'heart';
  }
  run.chain = 0;
  if (run.hearts > 0) {
    run.log = `${log}m`;
    run.hearts -= 1;
    run.saved += 1;
    run.pending = { k, chosen };
    return 'saved';
  }
  run.log = `${log}x`;
  run.status = 'over';
  run.end = { k, chosen };
  return 'over';
}

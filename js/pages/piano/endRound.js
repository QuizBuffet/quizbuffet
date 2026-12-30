// The end of a round: a pass opens the next step (PN.PASS_RIGHT right, or PN.PASS_RUN in a row at
// any point), the best per step and plays are kept, the end event goes out, the result shows.
import { PN } from '../../data/piano.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { savePn } from './savePn.js';
import { renderPn } from './renderPn.js';

export function endRound(ctx) {
  const run = ctx.run, store = ctx.store, n = run.step.n;
  store.plays = (store.plays || 0) + 1;
  store.best[n] = Math.max(store.best[n] || 0, run.right);
  if (run.passed) {
    if (!store.passed[n]) store.passed[n] = flashDay();
    store.step = Math.max(store.step, Math.min(n + 1, PN.STEPS.length));
  }
  savePn(store);
  trackEvent('piano_end', { step: n, right: run.right, total: PN.ROUND, passed: run.passed });
  ctx.result = { step: n, right: run.right, total: PN.ROUND, bestRow: run.bestRow, passed: run.passed };
  ctx.run = null;
  ctx.view = 'done';
  renderPn(ctx);
}

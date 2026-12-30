// The end of a round: a lesson keeps its best score and is passed at SH.PASS (the next lesson
// opens); sends shorthand_end (mode, right, total) and shows the result.
import { SH } from '../../data/shorthand.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveSh } from './saveSh.js';
import { nextUnit } from './nextUnit.js';
import { renderSh } from './renderSh.js';

export function endRound(ctx) {
  const run = ctx.run, store = ctx.store;
  const total = run.qs.length, right = run.right;
  const need = Math.ceil(SH.PASS * total);
  const passed = right >= need;
  if (run.unit) {
    const old = store.u[run.unit];
    const best = !old || right / total > old[0] / old[1] ? [right, total] : [old[0], old[1]];
    store.u[run.unit] = [...best, old && old[2] ? 1 : passed ? 1 : 0];
  }
  store.plays = (store.plays || 0) + 1;
  saveSh(store);
  trackEvent('shorthand_end', { mode: run.mode, right, total });
  const next = nextUnit(store);
  ctx.result = { mode: run.mode, unit: run.unit, right, total, passed, need, missed: run.missed, next: next ? next.id : null };
  ctx.view = 'done';
  renderSh(ctx);
}

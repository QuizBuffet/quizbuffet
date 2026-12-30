// The end of a round: the best for that way of playing, the step moved up when the player scored
// PT.PASS or more on their own step, the end event, the result view.
import { PT } from '../../data/periodicTable.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { savePt } from './savePt.js';
import { renderPt } from './renderPt.js';

export function finishPt(ctx) {
  const run = ctx.run, store = ctx.store;
  const right = run.got.filter((g, i) => g === run.list[i].z).length;
  const total = run.list.length;
  const newBest = right > (store.best[run.mode] || 0);
  if (newBest) store.best[run.mode] = right;
  let stepUp = 0;
  if (right >= PT.PASS && run.step === store.step && store.step < PT.STEPS.length) { store.step += 1; stepUp = store.step; }
  store.plays += 1;
  savePt(store);
  trackEvent('periodic_end', { mode: run.mode, right, total });
  ctx.result = { ...run, right, newBest, stepUp };
  ctx.run = null;
  ctx.view = 'result';
  renderPt(ctx);
}

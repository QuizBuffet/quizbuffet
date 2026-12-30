// The round is over: keeps the best score for this drawing and way to play, sends the end event
// (counts only) and shows the result.
import { ANATOMY } from '../../data/anatomy.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveAn } from './saveAn.js';
import { renderAn } from './renderAn.js';

export function endRound(ctx) {
  const run = ctx.run;
  const total = run.order.length;
  const store = ctx.store;
  const had = store.best[run.plate]?.[run.mode];
  const newBest = had == null || run.right > had;
  store.best[run.plate] = { ...store.best[run.plate], [run.mode]: newBest ? run.right : had };
  store.plays = (store.plays || 0) + 1;
  saveAn(store);
  const i = ANATOMY.PLATES.findIndex(p => p.id === run.plate);
  const next = ANATOMY.PLATES[(i + 1) % ANATOMY.PLATES.length].id;
  ctx.result = { plate: run.plate, mode: run.mode, right: run.right, total, best: store.best[run.plate][run.mode], newBest: newBest && had != null, next, log: run.log };
  trackEvent('anatomy_end', { plate: run.plate, mode: run.mode, right: run.right, total });
  ctx.run = null;
  ctx.view = 'done';
  renderAn(ctx);
}

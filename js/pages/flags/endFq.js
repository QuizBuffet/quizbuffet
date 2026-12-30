// The end of a round: the best per mode and region kept on this device, flags_end, the result.
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveFq } from './saveFq.js';
import { renderFq } from './renderFq.js';

export function endFq(ctx) {
  const run = ctx.run, store = ctx.store;
  const right = run.got.filter(Boolean).length;
  const key = `${run.mode}-${run.region}`;
  const newBest = store.best[key] == null || right > store.best[key];
  store.best[key] = Math.max(store.best[key] ?? 0, right);
  store.plays = (store.plays || 0) + 1;
  saveFq(store);
  trackEvent('flags_end', { mode: run.mode, right, total: run.items.length });
  ctx.result = { mode: run.mode, region: run.region, items: run.items, got: run.got, picks: run.picks, right, best: store.best[key], newBest };
  ctx.run = null;
  ctx.view = 'result';
  renderFq(ctx);
}

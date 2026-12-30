// The end of a round: the score, the best and what was found kept on this device, maps_end, and
// the result view.
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveMp } from './saveMp.js';
import { renderMp } from './renderMp.js';

export function finishRound(ctx) {
  const run = ctx.run, store = ctx.store;
  const total = run.qs.length;
  const prev = store.best[run.mode];
  store.best[run.mode] = Math.max(prev ?? 0, run.right);
  const got = new Set(store.got[run.mode] || []);
  run.qs.forEach((q, i) => { if (run.got[i] === q.id) got.add(q.id); });
  store.got[run.mode] = [...got];
  store.plays = (store.plays || 0) + 1;
  saveMp(store);
  trackEvent('maps_end', { mode: run.mode, right: run.right, total });
  ctx.result = { ...run, total, best: store.best[run.mode], newBest: prev == null || run.right > prev };
  ctx.run = null;
  ctx.view = 'result';
  renderMp(ctx);
}

// The end of a round: right answers, the best for this way to play kept on this device, the
// words_end event (counts only), the result view.
import { trackEvent } from '../../analytics/trackEvent.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { saveFw } from './saveFw.js';
import { renderFw } from './renderFw.js';

export function endRound(ctx) {
  const run = ctx.run, store = ctx.store;
  const right = run.got.filter((g, i) => g === run.qs[i].ans).length;
  const total = run.qs.length;
  const old = store.best[run.mode];
  const newBest = old !== undefined && right > old;
  store.best[run.mode] = Math.max(old ?? 0, right);
  store.plays += 1; store.right += right; store.total += total;
  saveFw(store);
  trackEvent('words_end', { mode: run.mode, right, total });
  ctx.result = { mode: run.mode, qs: run.qs, got: run.got, right, total, best: store.best[run.mode], newBest, dateText: fmtDate(new Date(), 'long') };
  ctx.run = null;
  ctx.view = 'end';
  renderFw(ctx);
}

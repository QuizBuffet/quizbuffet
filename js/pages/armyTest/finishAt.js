// The end of a sitting: the score out of the total, the best kept on this device, the end event,
// the result view.
import { trackEvent } from '../../analytics/trackEvent.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { rightOf } from './rightOf.js';
import { saveAt } from './saveAt.js';
import { renderAt } from './renderAt.js';

export function finishAt(ctx) {
  const parts = ctx.run.parts, store = ctx.store;
  const score = parts.reduce((s, p) => s + p.items.filter((x, i) => rightOf(x, p.got[i])).length, 0);
  const total = parts.reduce((s, p) => s + p.items.length, 0);
  const newBest = !store.plays || score > store.best;
  store.best = Math.max(store.best || 0, score);
  store.plays = (store.plays || 0) + 1;
  store.last = { d: flashDay(), score };
  saveAt(store);
  trackEvent('army_test_end', { score, total });
  ctx.result = { parts, score, total, best: store.best, newBest, dateText: fmtDate(new Date(), 'long') };
  ctx.run = null;
  ctx.view = 'result';
  renderAt(ctx);
}

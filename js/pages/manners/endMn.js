// The end of a round: the score, the best kept on this device, the end event, the score card.
import { trackEvent } from '../../analytics/trackEvent.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { saveMn } from './saveMn.js';
import { renderMn } from './renderMn.js';

export function endMn(ctx) {
  const { items, got } = ctx.run;
  const store = ctx.store;
  const score = items.filter((it, k) => got[k] === it.a).length;
  const total = items.length;
  const newBest = !store.plays || score > store.best;
  store.best = Math.max(store.best || 0, score);
  store.plays = (store.plays || 0) + 1;
  store.last = { d: flashDay(), score };
  saveMn(store);
  trackEvent('manners_end', { right: score, total });
  ctx.result = { items, got, score, total, best: store.best, newBest, dateText: fmtDate(new Date(), 'long') };
  ctx.run = null;
  ctx.view = 'done';
  renderMn(ctx);
}

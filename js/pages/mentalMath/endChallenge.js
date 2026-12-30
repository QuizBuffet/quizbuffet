// Time is up: the best score, best right count and longest combo are kept, the day counts for
// the streak, badges, the event, and the scorecard.
import { trackEvent } from '../../analytics/trackEvent.js';
import { rankOf } from './rankOf.js';
import { recordDay } from './recordDay.js';
import { awardBadges } from './awardBadges.js';
import { saveMm } from './saveMm.js';
import { renderMm } from './renderMm.js';
import { mmStreak } from './mmStreak.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { fmtDate } from '../../i18n/fmtDate.js';

export function endChallenge(ctx) {
  const run = ctx.run, store = ctx.store;
  if (!run || run.kind !== 'challenge' || run.ended) return;
  run.ended = true;
  const before = rankOf(store.best || 0).i;
  const newBest = run.score > (store.best || 0);
  if (newBest) { store.best = run.score; store.bestRight = run.right; }
  store.cb = Math.max(store.cb || 0, run.bestCombo);
  store.plays = (store.plays || 0) + 1;
  recordDay(store);
  const badges = awardBadges(store, ctx.lessons, { combo: run.bestCombo, score: run.score });
  saveMm(store);
  const rank = rankOf(store.best).i;
  trackEvent('mental_math_challenge', { score: run.score, right: run.right, combo: run.bestCombo, level: run.lv });
  const streak = mmStreak(store, flashDay()).n;
  ctx.result = { date: fmtDate(new Date()), streak, score: run.score, right: run.right, bestCombo: run.bestCombo, lv: run.lv, best: store.best, newBest: newBest && run.score > 0, rank, newRank: rank > before, badges };
  ctx.view = 'card';
  renderMm(ctx, 'top');
}

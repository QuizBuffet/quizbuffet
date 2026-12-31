// Time is up (or I'm done on an endless round): the best score, best right count and longest combo are kept, the day counts for
// the streak, badges, the event, and the scorecard.
import { endSounds } from './endSounds.js';
import { starsOf } from './starsOf.js';
import { keepPlay } from './keepPlay.js';
import { totalPts } from './totalPts.js';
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
  // a round started before lifetime points existed (no pts0) adds its whole score now
  if (run.pts0 === undefined) store.pts = totalPts(store) + run.score;
  const before = rankOf(run.pts0 ?? totalPts(store) - run.score).i;
  // an endless round has no clock, so its score never counts as the 1-minute best or rank
  const newBest = !run.endless && run.score > (store.best || 0);
  if (newBest) { store.best = run.score; store.bestRight = run.right; }
  store.cb = Math.max(store.cb || 0, run.bestCombo);
  store.plays = (store.plays || 0) + 1;
  // I'm done shows the scorecard but keeps the round (owner 2026-12-30: nobody wants to start
  // from zero after reaching a high level): Start continues it; a level key begins a fresh one.
  // lastLv stays as a fallback level for Start if the saved round is ever lost.
  if (run.endless && !run.bonus) { keepPlay(ctx); store.lastLv = run.lv; }
  recordDay(store);
  const badges = awardBadges(store, ctx.lessons, { combo: run.bestCombo, score: run.endless ? 0 : run.score });
  saveMm(store);
  const rank = rankOf(totalPts(store)).i;
  trackEvent(run.endless ? 'mental_math_play' : 'mental_math_challenge', { score: run.score, right: run.right, combo: run.bestCombo, level: run.lv });
  const streak = mmStreak(store, flashDay()).n;
  ctx.result = { endless: !!run.endless, bonus: run.bonus || '', date: fmtDate(new Date()), streak, score: run.score, right: run.right, total: run.right + run.wrong, bestCombo: run.bestCombo, lv: run.lv, best: store.best, newBest: newBest && run.score > 0, rank, newRank: rank > before, badges };
  ctx.view = 'card';
  renderMm(ctx, 'top');
  endSounds(ctx, { timeup: !run.endless, stars: run.endless ? starsOf(run.right, run.right + run.wrong) : 0, badge: badges.length > 0 });
}

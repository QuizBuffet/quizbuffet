// A new round of mode ('mix' for Start, or one of PT.MODES) on the player's step: draws the
// questions, sends the start event, opens the first question full screen.
import { PT } from '../../data/periodicTable.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { makeRound } from './makeRound.js';
import { renderPt } from './renderPt.js';

export function startRound(ctx, mode) {
  const step = ctx.store.step;
  const upTo = PT.STEPS[step - 1];
  ctx.run = { mode, step, upTo, list: makeRound(mode, upTo), got: [], i: 0 };
  ctx.view = 'run';
  trackEvent('periodic_start', { mode, step });
  renderPt(ctx);
}

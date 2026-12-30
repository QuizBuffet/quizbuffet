// A new round of PN.ROUND notes on one step (an open one; a locked number falls back to the
// player's current step) and its start event.
import { trackEvent } from '../../analytics/trackEvent.js';
import { stepOf } from './stepOf.js';
import { pickNote } from './pickNote.js';
import { renderPn } from './renderPn.js';

export function startStep(ctx, n = ctx.store.step) {
  const step = stepOf(n > ctx.store.step ? ctx.store.step : n);
  ctx.run = { step, i: 0, right: 0, row: 0, bestRow: 0, cur: pickNote(step, null), last: null, passNow: false, passed: false };
  ctx.view = 'run';
  trackEvent('piano_start', { step: step.n });
  renderPn(ctx);
}

// Starts a round: a lesson (its items), the review (every item, once all lessons are passed),
// Read it or Write it (the open lessons). Sends shorthand_start and opens the first question.
import { SH } from '../../data/shorthand.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { makeRound } from './makeRound.js';
import { openUnits } from './nextUnit.js';
import { renderSh } from './renderSh.js';

export function startRound(ctx, mode, unitId = null) {
  const items = mode === 'lesson' ? SH.UNITS.find(u => u.id === unitId).items
    : mode === 'review' ? SH.UNITS.flatMap(u => u.items)
      : openUnits(ctx.store).flatMap(u => u.items);
  ctx.run = { mode, unit: unitId, qs: makeRound(mode, items), i: 0, right: 0, missed: [], last: null };
  ctx.pad = { pts: [], u: 1 };
  ctx.view = 'run';
  trackEvent('shorthand_start', { mode });
  renderSh(ctx);
}

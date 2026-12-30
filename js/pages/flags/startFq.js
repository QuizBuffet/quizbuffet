// A new round of 10 in the chosen mode and region; sends flags_start.
import { trackEvent } from '../../analytics/trackEvent.js';
import { makeRound } from './makeRound.js';
import { renderFq } from './renderFq.js';

export function startFq(ctx) {
  ctx.run = makeRound(ctx.sel.mode, ctx.sel.region);
  ctx.result = null;
  ctx.view = 'run';
  trackEvent('flags_start', { mode: ctx.sel.mode, region: ctx.sel.region });
  renderFq(ctx);
}

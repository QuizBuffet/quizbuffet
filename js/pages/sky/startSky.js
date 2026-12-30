// A new round: loads the figures, makes the questions for the mode ('learn' is Start, at the
// player's step), sends sky_start and opens the first question full screen.
import { trackEvent } from '../../analytics/trackEvent.js';
import { loadSky } from './loadSky.js';
import { makeRound } from './makeRound.js';
import { renderSky } from './renderSky.js';

export function startSky(ctx, mode) {
  ctx.lastMode = mode;
  loadSky().then(data => {
    ctx.figs = data.figs;
    const step = ctx.store.step || 1;
    ctx.run = { mode, step, qs: makeRound(ctx.figs, mode, step), i: 0, got: [], after: null };
    ctx.view = 'run';
    trackEvent('sky_start', { mode });
    renderSky(ctx);
  }, () => { ctx.view = 'err'; renderSky(ctx); });
}

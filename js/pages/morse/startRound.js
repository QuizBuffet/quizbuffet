// A new round: mode read (Start, or Practice from Learn: src learn), tap or cipher; Learn group g
// for read and tap, the cipher type (or 'mix') for cipher. Sends the start event and plays the
// first code.
import { trackEvent } from '../../analytics/trackEvent.js';
import { makeRound } from './makeRound.js';
import { renderMc } from './renderMc.js';
import { playQ } from './playQ.js';

export function startRound(ctx, mode, g, type, src = mode) {
  const qs = makeRound(mode, g, type);
  ctx.run = { mode, g, type, src, qs, i: 0, got: qs.map(() => null), answered: false, sent: '' };
  ctx.view = 'run';
  trackEvent('morse_start', { mode: src });
  renderMc(ctx);
  playQ(ctx);
}

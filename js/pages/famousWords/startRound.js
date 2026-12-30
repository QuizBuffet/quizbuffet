// A new round of 10 in one way to play (mix, who, finish or when): loads the lines on first use,
// sends words_start and shows the first question full screen.
import { trackEvent } from '../../analytics/trackEvent.js';
import { loadBank } from './loadBank.js';
import { makeRound } from './makeRound.js';
import { renderFw } from './renderFw.js';

export function startRound(ctx, mode) {
  loadBank().then(bank => {
    ctx.bank = bank;
    ctx.run = { mode, qs: makeRound(bank, mode), i: 0, got: [] };
    ctx.view = 'run';
    trackEvent('words_start', { mode });
    renderFw(ctx);
  }, () => { ctx.view = 'err'; renderFw(ctx); });
}

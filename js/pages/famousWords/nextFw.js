// Next: the next question, or the end of the round after the last one.
import { renderFw } from './renderFw.js';
import { endRound } from './endRound.js';

export function nextFw(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] === undefined) return;
  if (run.i + 1 >= run.qs.length) { endRound(ctx); return; }
  run.i += 1;
  renderFw(ctx);
}

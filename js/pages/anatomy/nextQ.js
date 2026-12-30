// Next: the next part, or the round's end after the last one.
import { renderAn } from './renderAn.js';
import { endRound } from './endRound.js';

export function nextQ(ctx) {
  const run = ctx.run;
  if (!run || !run.last) return;
  run.qi++;
  run.last = null;
  if (run.qi >= run.order.length) { endRound(ctx); return; }
  renderAn(ctx);
}

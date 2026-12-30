// Next question (the map back to its whole view, or Name it's view of the next country), or the end of the round.
import { mapOf } from './mapOf.js';
import { renderMp } from './renderMp.js';
import { finishRound } from './finishRound.js';

export function nextQ(ctx) {
  const run = ctx.run;
  if (!run || run.got[run.i] == null) return;
  if (run.i + 1 >= run.qs.length) { finishRound(ctx); return; }
  run.i += 1;
  run.map = mapOf(run.mode, ctx.data, run.qs[run.i].id);
  run.view = null;
  renderMp(ctx);
}

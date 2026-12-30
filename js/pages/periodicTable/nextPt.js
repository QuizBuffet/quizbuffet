// Next question, or the end of the round after the last one.
import { renderPt } from './renderPt.js';
import { finishPt } from './finishPt.js';

export function nextPt(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] === undefined) return;
  if (run.i + 1 >= run.list.length) { finishPt(ctx); return; }
  run.i += 1;
  renderPt(ctx);
}

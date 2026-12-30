// The player's answer (an atomic number, from a choice or a table cell) for the question on
// screen; a second tap on an answered question does nothing.
import { renderPt } from './renderPt.js';

export function answerPt(ctx, z) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] !== undefined) return;
  run.got[run.i] = z;
  renderPt(ctx, 'next');
}

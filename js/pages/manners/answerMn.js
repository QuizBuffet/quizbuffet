// Counts the tapped answer for the situation on screen (once) and shows the verdict and why.
import { renderMn } from './renderMn.js';

export function answerMn(ctx, a) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] != null) return;
  run.got[run.i] = a;
  renderMn(ctx, 'next');
}

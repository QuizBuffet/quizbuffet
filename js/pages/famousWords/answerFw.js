// A tap on an answer is the answer (it counts at once): it is kept, and the same question is drawn
// again with the right answer, the player's pick and the source, until Next.
import { renderFw } from './renderFw.js';

export function answerFw(ctx, i) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] !== undefined) return;
  run.got[run.i] = i;
  renderFw(ctx, 'next');
}

// Records the confirmed answer to the question on screen (a tap on a choice, or Check on the
// pad): counts it, keeps a missed item for the end, and shows the verdict with Next.
import { renderSh } from './renderSh.js';

export function recordAnswer(ctx, last) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.last) return;
  run.last = last;
  const item = run.qs[run.i].item;
  if (last.ok) run.right += 1;
  else if (!run.missed.includes(item)) run.missed.push(item);
  renderSh(ctx, 'next');
}

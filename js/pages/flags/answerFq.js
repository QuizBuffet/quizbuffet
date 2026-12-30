// A tap on a choice is the answer: it is marked right or wrong and stays on screen with Next.
import { renderFq } from './renderFq.js';

export function answerFq(ctx, pick) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.last) return;
  const ok = pick === run.items[run.i].c;
  run.got.push(ok);
  (run.picks = run.picks || []).push(pick);
  run.last = { pick, ok };
  renderFq(ctx, 'next');
}

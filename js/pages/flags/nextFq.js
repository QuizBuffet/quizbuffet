// Next question, or the end of the round after the last one.
import { renderFq } from './renderFq.js';
import { endFq } from './endFq.js';

export function nextFq(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || !run.last) return;
  if (run.i + 1 >= run.items.length) { endFq(ctx); return; }
  run.i += 1;
  run.last = null;
  renderFq(ctx);
}

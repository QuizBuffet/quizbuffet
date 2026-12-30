// After an answer: the next situation, or the score after the last one.
import { renderMn } from './renderMn.js';
import { endMn } from './endMn.js';

export function nextMn(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] == null) return;
  if (run.i + 1 >= run.items.length) { endMn(ctx); return; }
  run.i += 1;
  renderMn(ctx);
}

// Next in a lesson set or the Daily 10, or the end screen after the last one.
import { renderMm } from './renderMm.js';
import { endSet } from './endSet.js';

export function nextInSet(ctx) {
  const run = ctx.run;
  if (!run.last) return;
  if (run.i + 1 >= run.list.length) { endSet(ctx); return; }
  run.i += 1; run.cur = run.list[run.i]; run.last = null;
  renderMm(ctx, 'input');
}

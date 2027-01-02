// Counts the tapped answer for the situation on screen (once), remembers it in this browser at once,
// and shows the verdict and why.
import { rightIn } from './rightIn.js';
import { saveMn } from './saveMn.js';
import { renderMn } from './renderMn.js';
import { answerSounds } from './answerSounds.js';

export function answerMn(ctx, a) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.got[run.i] != null) return;
  run.got[run.i] = a; // the same array as store.lap.got
  ctx.store.lap.ok = rightIn(run.items, run.got);
  ctx.store.plays = ctx.store.plays || 1;
  saveMn(ctx.store);
  renderMn(ctx, 'next');
  answerSounds(run);
}

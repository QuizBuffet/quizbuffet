// Next after an answer: the following question, or the end of the round.
import { renderSh } from './renderSh.js';
import { endRound } from './endRound.js';

export function nextQuestion(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || !run.last) return;
  if (run.i + 1 >= run.qs.length) { endRound(ctx); return; }
  run.i += 1;
  run.last = null;
  ctx.pad = { pts: [], u: 1 };
  renderSh(ctx);
}

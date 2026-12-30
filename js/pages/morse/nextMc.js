// Next question, or the result after the last one.
import { renderMc } from './renderMc.js';
import { endRound } from './endRound.js';
import { playQ } from './playQ.js';

export function nextMc(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || !run.answered) return;
  if (run.i + 1 >= run.qs.length) { endRound(ctx); return; }
  run.i += 1;
  run.answered = false;
  run.sent = '';
  renderMc(ctx);
  playQ(ctx);
}

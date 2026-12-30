// Records the answer to the question on screen (a picked character, the dots and dashes sent, or
// a typed word) once, and shows the verdict with Next.
import { renderMc } from './renderMc.js';

export function answerMc(ctx, value) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.answered) return;
  run.got[run.i] = value;
  run.answered = true;
  renderMc(ctx);
}

// Confirms an answer to the question on screen (a choice index, or a star index in Find the
// star): it is kept, and the same question is drawn again with the verdict and Next.
import { renderSky } from './renderSky.js';

export function answerSky(ctx, value) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.after) return;
  const q = run.qs[run.i];
  const pick = q.choices ? q.choices[value] : value;
  run.got[run.i] = pick;
  run.after = { pick };
  renderSky(ctx);
}

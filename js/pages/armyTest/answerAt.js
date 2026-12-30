// Records an answer (or a skip, null) for the question on screen and moves on; the part ends
// after its last question.
import { renderAt } from './renderAt.js';
import { endPart } from './endPart.js';

export function answerAt(ctx, value) {
  const run = ctx.run;
  if (ctx.view !== 'run') return;
  const p = run.parts[run.pi];
  p.got[run.qi] = value;
  if (run.qi + 1 >= p.items.length) { endPart(ctx); return; }
  run.qi += 1;
  renderAt(ctx, 'input');
}

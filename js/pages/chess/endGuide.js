// The last guided move was played: the lesson counts as taught (not as solved) in this browser.
import { saveChess } from './saveChess.js';

export function endGuide(ctx) {
  ctx.g.guide.at = 'done';
  ctx.g.busy = false;
  ctx.store.taught = { ...ctx.store.taught, [ctx.g.lesson.id]: 1 };
  saveChess(ctx.store);
}

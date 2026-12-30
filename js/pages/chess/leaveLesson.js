// Back to the lesson list (the X, Escape, All lessons): stops a pending computer move.
import { renderChess } from './renderChess.js';

export function leaveLesson(ctx) {
  clearTimeout(ctx.timer);
  ctx.g = null;
  ctx.view = 'home';
  renderChess(ctx);
}

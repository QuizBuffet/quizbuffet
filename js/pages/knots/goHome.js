// Back to the home view (the X, Escape, All knots).
import { stopPlay } from './stopPlay.js';
import { renderKn } from './renderKn.js';

export function goHome(ctx) {
  stopPlay(ctx);
  ctx.view = 'home';
  ctx.lesson = null;
  ctx.quiz = null;
  renderKn(ctx, false);
  ctx.root.scrollIntoView({ block: 'start' });
}

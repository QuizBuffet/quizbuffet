// Leaves the game screen (the X, Escape, Back to the lessons): the home view with the new scores.
// A round left midway is not counted.
import { renderSh } from './renderSh.js';

export function goHome(ctx) {
  ctx.run = null; ctx.result = null; ctx.view = 'home';
  renderSh(ctx, 'home');
}

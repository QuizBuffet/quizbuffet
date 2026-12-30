// The X or Escape: back to the start view, out of full screen; the round is dropped.
import { renderMn } from './renderMn.js';

export function leaveMn(ctx) {
  ctx.run = null;
  ctx.view = 'home';
  renderMn(ctx);
  ctx.root.scrollIntoView({ block: 'start' });
}

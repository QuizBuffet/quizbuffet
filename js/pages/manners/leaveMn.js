// The X or Escape: back to the start view, out of full screen. Every answer is already kept, so
// Continue goes on at the next situation.
import { sendEnd } from './sendEnd.js';
import { renderMn } from './renderMn.js';

export function leaveMn(ctx) {
  if (ctx.run) sendEnd(ctx.run);
  ctx.run = null;
  ctx.view = 'home';
  renderMn(ctx);
  ctx.root.scrollIntoView({ block: 'start' });
}

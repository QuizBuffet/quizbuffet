// A fresh question for the current drill. `focus` is passed to renderSnt.
import { SNT_DRILLS } from './sntDrills.js';
import { renderSnt } from './renderSnt.js';

export function nextSnt(ctx, root, focus = '') {
  ctx.q = SNT_DRILLS.find(d => d.id === ctx.drill).make();
  ctx.done = false;
  ctx.right = false;
  ctx.picked = null;
  ctx.typed = '';
  ctx.err = false;
  renderSnt(ctx, root, focus);
}

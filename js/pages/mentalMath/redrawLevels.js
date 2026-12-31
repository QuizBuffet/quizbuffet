// Redraws only the level picker of the home view after a range chip was opened or closed, and
// puts focus back: on the first chip of the opened line, or on the range chip that was closed.
import { homeState } from './homeState.js';
import { levelPickHtml } from './levelPickHtml.js';

export function redrawLevels(ctx, from, to) {
  const box = ctx.root.querySelector('.mh-lvpick');
  if (!box) return;
  box.outerHTML = levelPickHtml({ ...homeState(ctx.store, true), lvOpen: ctx.lvOpen || null });
  const next = ctx.lvOpen
    ? ctx.root.querySelector('#mm-lvopen .mh-lvc')
    : ctx.root.querySelector(`.mh-lvc-grp[data-from="${from}"][data-to="${to}"]`);
  next?.focus({ preventScroll: true });
}

// Draws the current view into #ch-app (the lesson list, or a lesson in full screen), keeps the lesson for a reload, and puts focus where the player needs it: the square
// last used, the first piece choice of a promotion, or Next once a lesson is over.
import { homeHtml } from './homeHtml.js';
import { playHtml } from './playHtml.js';
import { keepGame } from './keepGame.js';
import { fitBoard } from './fitBoard.js';
import { slidePiece } from './slidePiece.js';

export function renderChess(ctx, focus = 'top') {
  const full = ctx.view === 'play' && ctx.g;
  const html = full ? playHtml(ctx.g) : homeHtml(ctx.store, true);
  const hadFocus = ctx.root.contains(document.activeElement);
  ctx.root.innerHTML = html;
  ctx.root.dataset.view = full ? 'play' : 'home';
  keepGame(ctx);
  document.documentElement.classList.remove('ch-resume');
  ctx.root.classList.toggle('mm-full', !!full);
  ctx.root.classList.toggle('ch-full', !!full);
  document.documentElement.classList.toggle('mm-lock', !!full);
  if (!full) return;
  if (focus === 'top') ctx.root.scrollTop = 0;
  const g = ctx.g;
  fitBoard(ctx);
  if (g.slide) { g.slide = false; slidePiece(ctx.root, g.last); }
  if (g.promo) ctx.root.querySelector('.ch-pro')?.focus({ preventScroll: true });
  else if ((g.over || (g.guide && g.guide.at !== 'go')) && focus !== 'none') {
    ctx.root.querySelector('#ch-next')?.focus({ preventScroll: true });
    ctx.root.querySelector('.ch-end, .ch-coach')?.scrollIntoView({ block: 'nearest' });
  }
  else if (focus === 'board' && hadFocus) ctx.root.querySelector('.ch-sq[tabindex="0"]')?.focus({ preventScroll: true });
}

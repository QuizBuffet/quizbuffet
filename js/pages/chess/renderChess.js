// Draws the current view into #ch-app (the lesson list, or a lesson in full screen with an X to
// leave), keeps the lesson for a reload, and puts focus where the player needs it: the square
// last used, the first piece choice of a promotion, or Next once a lesson is over.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { playHtml } from './playHtml.js';
import { keepGame } from './keepGame.js';

export function renderChess(ctx, focus = 'top') {
  const full = ctx.view === 'play' && ctx.g;
  const html = full ? playHtml(ctx.g) : homeHtml(ctx.store, true);
  const hadFocus = ctx.root.contains(document.activeElement);
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x ch-x" data-act="home" aria-label="${esc(t('ch.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = full ? 'play' : 'home';
  keepGame(ctx);
  ctx.root.classList.toggle('mm-full', !!full);
  ctx.root.classList.toggle('ch-full', !!full);
  document.documentElement.classList.toggle('mm-lock', !!full);
  if (!full) return;
  if (focus === 'top') ctx.root.scrollTop = 0;
  const g = ctx.g;
  if (g.promo) ctx.root.querySelector('.ch-pro')?.focus({ preventScroll: true });
  else if (g.over && focus !== 'none') ctx.root.querySelector('#ch-next')?.focus({ preventScroll: true });
  else if (focus === 'board' && hadFocus) ctx.root.querySelector('.ch-sq[tabindex="0"]')?.focus({ preventScroll: true });
}

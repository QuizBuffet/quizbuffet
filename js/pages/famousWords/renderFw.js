// Draws the current view into #fw-app (home, a question, the end of a round, a load error). A
// round and its end play full screen with a round X to leave (Escape too), and the page under it
// does not scroll (html.mm-lock, shared with Mental math). Focus goes to the first answer, or to
// Next once answered.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { questionHtml } from './questionHtml.js';
import { resultHtml } from './resultHtml.js';
import { keepRound } from './keepRound.js';

export function renderFw(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'run' ? questionHtml(ctx.run, ctx.bank)
    : v === 'end' ? resultHtml(ctx.result, ctx.bank)
      : v === 'err' ? `<div class="mm-err"><p>${esc(t('fw.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="start" data-mode="mix">${esc(t('fw.retry'))}</button></div>`
        : homeHtml(ctx.store, true);
  const full = v === 'run' || v === 'end';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('fw.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  keepRound(ctx);
  ctx.root.classList.toggle('fw-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  if (navigator.share) for (const b of ctx.root.querySelectorAll('.mm-more')) b.hidden = false;
  if (!full) return;
  if (focus === 'top') ctx.root.scrollTop = 0;
  if (focus === 'none') return;
  const next = ctx.root.querySelector('#fw-next');
  if (next) { next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' }); return; }
  ctx.root.querySelector('.fw-pick:not([disabled])')?.focus({ preventScroll: true });
}

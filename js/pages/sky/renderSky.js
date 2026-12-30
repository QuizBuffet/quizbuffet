// Draws the current view into #sky-app (home, a question, the result, a load error). A round and
// its result play full screen with a round X to leave (owner rule 2026-12-30, as Mental math).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { resultHtml } from './resultHtml.js';

export function renderSky(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'run' ? runHtml(ctx.figs, ctx.run)
    : v === 'result' ? resultHtml(ctx.result)
      : v === 'err' ? `<div class="mm-err"><p>${esc(t('sky.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="retry">${esc(t('sky.retry'))}</button> <button type="button" class="mm-link" data-act="home">${esc(t('sky.home'))}</button></div>`
        : homeHtml(ctx.store, true);
  const full = v === 'run' || v === 'result';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('sky.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('sky-full', full);
  document.documentElement.classList.toggle('sky-lock', full);
  if (full) ctx.root.scrollTop = 0;
  if (v === 'run' && focus !== 'none') {
    const el = ctx.root.querySelector('#sky-next') || ctx.root.querySelector('.sky-pick') || ctx.root.querySelector('[data-star]');
    el?.focus({ preventScroll: true });
  }
  if (v === 'home' && focus === 'top') {
    const r = ctx.root.getBoundingClientRect();
    if (r.top < 0) ctx.root.scrollIntoView({ block: 'start' });
  }
}

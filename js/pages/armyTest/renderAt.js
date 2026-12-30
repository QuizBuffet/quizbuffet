// Draws the current view into #at-app (home, part intro, question, result, load error) and puts
// focus where the player needs it.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { partIntroHtml } from './partIntroHtml.js';
import { runHtml } from './runHtml.js';
import { resultHtml } from './resultHtml.js';

export function renderAt(ctx, focus = 'top') {
  const v = ctx.view;
  ctx.root.innerHTML = v === 'part' ? partIntroHtml(ctx.run)
    : v === 'run' ? runHtml(ctx.run)
      : v === 'result' ? resultHtml(ctx.result)
        : v === 'err' ? `<div class="mm-err"><p>${esc(t('at.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="start">${esc(t('at.retry'))}</button></div>`
          : homeHtml(ctx.store, true);
  ctx.root.dataset.view = v;
  if (navigator.share) for (const b of ctx.root.querySelectorAll('.mm-more')) b.hidden = false;
  if (matchMedia('(pointer: coarse)').matches) for (const box of ctx.root.querySelectorAll('#mm-in')) box.setAttribute('inputmode', 'none');
  if (v === 'run' && focus !== 'none') (ctx.root.querySelector('#mm-in') || ctx.root.querySelector('.at-pick'))?.focus({ preventScroll: true });
  if (v === 'part') ctx.root.querySelector('.at-go')?.focus({ preventScroll: true });
  if (focus === 'top') {
    const r = ctx.root.getBoundingClientRect();
    if (r.top < 0 || r.top > (v === 'run' || v === 'part' ? 8 : innerHeight * 0.6)) ctx.root.scrollIntoView({ block: 'start' });
  }
}

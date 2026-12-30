// Draws the current view into #mn-app. A round and its score card play full screen (owner
// 2026-12-30) with a round X to leave; focus goes to Next after an answer, else to the top.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { doneHtml } from './doneHtml.js';
import { keepRound } from './keepRound.js';

export function renderMn(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'run' ? runHtml(ctx.run, ctx.run.items[ctx.run.i])
    : v === 'done' ? doneHtml(ctx.result)
      : v === 'err' ? `<div class="mm-err"><p>${esc(t('mn.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="start">${esc(t('mn.retry'))}</button></div>`
        : homeHtml(ctx.store, true);
  const full = v === 'run' || v === 'done';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('mn.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  keepRound(ctx);
  ctx.root.classList.toggle('mn-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  if (navigator.share) for (const b of ctx.root.querySelectorAll('.mm-more')) b.hidden = false;
  if (!full) return;
  if (focus === 'next') {
    ctx.root.querySelector('#mn-next')?.focus({ preventScroll: true });
    return;
  }
  ctx.root.scrollTop = 0;
  // focus the situation, not an answer button, so no answer looks picked before a tap
  (ctx.root.querySelector('.mn-run') || ctx.root.querySelector('#mn-again'))?.focus({ preventScroll: true });
}

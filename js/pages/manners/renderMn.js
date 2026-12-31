// Draws the current view into #mn-app. A round and its score card play full screen (owner
// 2026-12-30), its bar has the X to leave; focus goes to Next after an answer, else to the top.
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
      : v === 'err' ? `<div class="mn-err"><p>${esc(t('mn.loadErr'))}</p><button type="button" class="mn-gold" data-act="start">${esc(t('mn.retry'))}</button></div>`
        : homeHtml(ctx.store, true, ctx.total);
  const full = v === 'run' || v === 'done';
  ctx.root.innerHTML = html;
  ctx.root.dataset.view = v;
  ctx.root.classList.add('mn-on');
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

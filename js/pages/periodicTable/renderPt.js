// Draws the current view into #pt-app: the home view, or a question or the round's result full
// screen with a round X to leave (owner 2026-12-30), and puts focus where the player needs it.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { resultHtml } from './resultHtml.js';

export function renderPt(ctx, focus = 'top') {
  const v = ctx.view;
  const full = v === 'run' || v === 'result';
  const html = v === 'run' ? runHtml(ctx.run) : v === 'result' ? resultHtml(ctx.result) : homeHtml(ctx.store, true, ctx.sel);
  ctx.root.innerHTML = full ? `<button type="button" class="pt-x" data-act="home" aria-label="${esc(t('pt.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('pt-full', full);
  document.documentElement.classList.toggle('pt-lock', full);
  if (focus === 'none') return;
  if (full && focus === 'top') ctx.root.scrollTop = 0;
  if (v === 'run' && focus === 'next') {
    const next = ctx.root.querySelector('#pt-next');
    next?.focus({ preventScroll: true });
    const hit = ctx.root.querySelector('.pt-cell.pt-ok');
    hit?.scrollIntoView({ block: 'nearest', inline: 'center' });
  } else if (v === 'run') (ctx.root.querySelector('.pt-pick') || ctx.root.querySelector('.pt-x'))?.focus({ preventScroll: true });
  else if (v === 'result') ctx.root.querySelector('#pt-again')?.focus({ preventScroll: true });
  else if (focus === 'home') ctx.root.querySelector('[data-act="start"]')?.focus({ preventScroll: true });
}

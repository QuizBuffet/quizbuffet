// Draws the current view into #dr-app (home, a cursive item, a lesson's end, a Ruskin exercise,
// a go-draw prompt). Play views open full screen (#dr-app.dr-full, html.dr-lock: the page does
// not scroll) with a round X to leave; Escape leaves too (bindDr.js).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { traceHtml } from './traceHtml.js';
import { lessonDoneHtml } from './lessonDoneHtml.js';
import { exHtml } from './exHtml.js';
import { promptHtml } from './promptHtml.js';
import { layoutStage } from './layoutStage.js';

export function renderDr(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'trace' ? traceHtml(ctx) : v === 'lessonDone' ? lessonDoneHtml(ctx) : v === 'ex' ? exHtml(ctx) : v === 'prompt' ? promptHtml(ctx) : homeHtml(ctx.store, true);
  const full = v === 'trace' || v === 'lessonDone' || v === 'ex';
  const wasFull = ctx.root.classList.contains('dr-full');
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('dr.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('dr-full', full);
  document.documentElement.classList.toggle('dr-lock', full);
  if (full) layoutStage(ctx);
  const next = ctx.root.querySelector('#dr-next');
  if (focus === 'next' && next) next.focus({ preventScroll: true });
  else if (full && focus === 'top') ctx.root.querySelector('.dr-h')?.focus?.({ preventScroll: true });
  if (!full && (wasFull || v === 'prompt') && focus !== 'none') {
    const r = ctx.root.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.6) ctx.root.scrollIntoView({ block: 'start' });
  }
}

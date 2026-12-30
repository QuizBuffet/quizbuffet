// Draws the current view into #an-app. A round and its result play full screen (fixed layer,
// page scroll locked) with a round X to leave; focus goes to Next after an answer.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { doneHtml } from './doneHtml.js';
import { keepRound } from './keepRound.js';
import { fitFig } from './fitFig.js';

export function renderAn(ctx, focus = 'top') {
  const v = ctx.view;
  const full = v === 'run' || v === 'done';
  const html = v === 'run' ? runHtml(ctx.run) : v === 'done' ? doneHtml(ctx.result) : homeHtml(ctx.store, true, ctx.mode);
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('an.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('an-full', full);
  document.documentElement.classList.toggle('an-lock', full);
  keepRound(ctx);
  fitFig(ctx.root);
  if (full && focus === 'top') ctx.root.scrollTop = 0;
  if (v === 'run' && focus === 'next') ctx.root.querySelector('#an-next')?.focus({ preventScroll: true });
  else if (v === 'run' && focus !== 'none') (ctx.root.querySelector('.an-pick') || ctx.root.querySelector('#an-q'))?.focus?.({ preventScroll: true });
  if (v === 'done' && focus !== 'none') ctx.root.querySelector('#an-again')?.focus({ preventScroll: true });
  if (!full && focus === 'home') ctx.root.scrollIntoView({ block: 'start' });
}

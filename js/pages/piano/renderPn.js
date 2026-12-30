// Draws the current view into #pn-app. A round and its result play full screen (#pn-app.pn-full,
// html.pn-lock stops page scroll) with a round X to leave; focus goes to Next after an answer.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { doneHtml } from './doneHtml.js';

export function renderPn(ctx) {
  const v = ctx.view;
  const html = v === 'run' ? runHtml(ctx.run) : v === 'done' ? doneHtml(ctx.result) : homeHtml(ctx.store, true);
  const full = v !== 'home';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x pn-x" data-act="home" aria-label="${esc(t('pn.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('pn-full', full);
  document.documentElement.classList.toggle('pn-lock', full);
  if (v === 'run' && ctx.run.last) ctx.root.querySelector('#pn-next')?.focus({ preventScroll: true });
  else if (v === 'run') ctx.root.querySelector('.pn-run')?.focus?.({ preventScroll: true });
  else if (v === 'done') ctx.root.querySelector('.mm-row .mm-btn')?.focus({ preventScroll: true });
}

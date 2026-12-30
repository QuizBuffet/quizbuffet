// Draws the current view into #sh-app (home, a lesson to learn, a question, the result) and puts
// focus where the player needs it. Everything but home plays full screen with a round X.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { learnHtml } from './learnHtml.js';
import { runHtml } from './runHtml.js';
import { doneHtml } from './doneHtml.js';
import { bindPad } from './bindPad.js';
import { keepRound } from './keepRound.js';

export function renderSh(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'learn' ? learnHtml(ctx.unit)
    : v === 'run' ? runHtml(ctx.run, ctx.store)
      : v === 'done' ? doneHtml(ctx.result)
        : homeHtml(ctx.store, true);
  const full = v !== 'home';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('sh.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('sh-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  keepRound(ctx);
  if (v === 'run') bindPad(ctx);
  if (full && focus !== 'none') {
    if (focus === 'top') ctx.root.scrollTop = 0;
    const el = focus === 'next' ? ctx.root.querySelector('#sh-next') : ctx.root.querySelector('.sh-pick, #sh-check, [data-act="practice"], .sh-done .mm-btn-gold');
    el?.focus({ preventScroll: focus === 'top' });
    if (focus === 'next') el?.scrollIntoView({ block: 'nearest' });
  }
  if (!full && focus === 'home') ctx.root.scrollIntoView({ block: 'start' });
}

// Draws the current view into #fq-app (home, a question, the result). A round and its result play
// full screen with a round X to leave (owner rule 2026-12-30), and focus goes where the player
// needs it: the first choice, then Next after an answer.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { resultHtml } from './resultHtml.js';
import { keepRound } from './keepRound.js';
import { pageLang } from './pageLang.js';

export function renderFq(ctx, focus = 'top') {
  const v = ctx.view, lang = pageLang();
  const html = v === 'run' ? runHtml(ctx.run, lang) : v === 'result' ? resultHtml(ctx.result, lang) : homeHtml(ctx.store, true, ctx.sel);
  const full = v !== 'home';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x fq-x" data-act="home" aria-label="${esc(t('fq.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('fq-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  keepRound(ctx);
  if (!full) return;
  if (focus === 'top') ctx.root.scrollTop = 0;
  if (v === 'run' && focus !== 'none') {
    const el = ctx.run.last ? ctx.root.querySelector('#fq-next') : ctx.root.querySelector('.fq-choice');
    el?.focus({ preventScroll: true });
    if (ctx.run.last) ctx.root.querySelector('#fq-after')?.scrollIntoView({ block: 'nearest' });
  }
}

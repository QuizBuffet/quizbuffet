// Draws the current view into #mc-app: home, Learn the letters, the cipher menu (in the page),
// or a round and its result (full screen with a round X; Escape leaves too), and puts focus where
// the player needs it.
import { t } from '../../i18n/t.js';
import { getSoundEnabled } from '../../utils/soundPref.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { learnHtml } from './learnHtml.js';
import { ciphersHtml } from './ciphersHtml.js';
import { runHtml } from './runHtml.js';
import { resultHtml } from './resultHtml.js';

export function renderMc(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'learn' ? learnHtml(ctx.store) : v === 'ciphers' ? ciphersHtml()
    : v === 'run' ? runHtml(ctx.run) : v === 'result' ? resultHtml(ctx.result)
      : homeHtml(ctx.store, true, getSoundEnabled());
  const full = v === 'run' || v === 'result';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x mc-x" data-act="home" aria-label="${esc(t('mc.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('mc-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  if (full && focus !== 'keep') ctx.root.scrollTop = 0;
  if (focus === 'none') return;
  if (v === 'run') {
    const el = ctx.run.answered ? ctx.root.querySelector('#mc-next')
      : ctx.root.querySelector('#mc-in') || ctx.root.querySelector('#mc-key') || ctx.root.querySelector('.mc-pick');
    // the cipher box only takes focus on a computer (a phone keyboard would cover the code)
    if (el && !(el.id === 'mc-in' && matchMedia('(pointer: coarse)').matches)) el.focus({ preventScroll: true });
    ctx.root.querySelector('#mc-next')?.scrollIntoView({ block: 'nearest' });
  } else if (!full) {
    const r = ctx.root.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.6) ctx.root.scrollIntoView({ block: 'start' });
    if (v !== 'home') ctx.root.querySelector('h2')?.setAttribute('tabindex', '-1');
    if (v !== 'home') ctx.root.querySelector('h2')?.focus({ preventScroll: true });
  }
}

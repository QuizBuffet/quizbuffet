// Draws the current view into #mm-app and puts focus where the player needs it: the answer box
// on a problem, Next after a lesson answer, the box's top after a screen change.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';
import { homeHtml } from './homeHtml.js';
import { homeState } from './homeState.js';
import { learnHtml } from './learnHtml.js';
import { runHtml } from './runHtml.js';
import { cardHtml } from './cardHtml.js';
import { roundOverHtml } from './roundOverHtml.js';
import { setDoneHtml } from './setDoneHtml.js';
import { keepRound } from './keepRound.js';
import { tickSecs } from './tickSecs.js';

function errHtml() {
  return `<div class="mm-err"><p>${esc(t('mm.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="retry">${esc(t('mm.retry'))}</button> <button type="button" class="mm-link" data-act="home">${esc(t('mm.home'))}</button></div>`;
}

export function renderMm(ctx, focus = 'top') {
  const v = ctx.view;
  const html = v === 'learn' ? (ctx.lessons ? learnHtml(ctx.lessons, ctx.store) : errHtml())
    : v === 'run' ? runHtml(ctx.run)
      : v === 'card' ? (ctx.result?.endless ? roundOverHtml(ctx.result) : cardHtml(ctx.result))
        : v === 'done' ? setDoneHtml(ctx.result)
          : v === 'err' ? errHtml()
            : homeHtml(homeState(ctx.store, true));
  // a round and its scorecard play full screen (owner 2026-12-30), with an X to leave; a challenge
  // round and the endless score screen draw their own top bar with its X (the game look)
  const full = v === 'run' || v === 'card' || v === 'done';
  const game = (v === 'run' && ctx.run?.kind === 'challenge') || (v === 'card' && !!ctx.result?.endless);
  ctx.root.innerHTML = full && !game ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('mm.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  keepRound(ctx);
  document.documentElement.classList.remove('mm-resume');
  tickSecs(ctx);
  ctx.root.classList.toggle('mm-full', full);
  ctx.root.classList.toggle('mg-on', game);
  document.documentElement.classList.toggle('mm-lock', full);
  if (full) ctx.root.scrollTop = focus === 'top' ? 0 : ctx.root.scrollTop;
  if (navigator.share) for (const b of ctx.root.querySelectorAll('.mm-more')) b.hidden = false;
  const coarse = matchMedia('(pointer: coarse)').matches;
  for (const box of ctx.root.querySelectorAll('#mm-in')) if (coarse) box.setAttribute('inputmode', 'none');
  const input = ctx.root.querySelector('#mm-in:not([disabled])');
  if (v === 'run' && input && focus !== 'none') input.focus({ preventScroll: true });
  else if (v === 'run' && focus === 'next') {
    const next = ctx.root.querySelector('#mm-next');
    next?.focus({ preventScroll: true });
    next?.scrollIntoView({ block: 'nearest' });
  }
  if (focus === 'top' && !full) {
    // a problem starts with the game box at the top of the screen, so the whole pad fits on a phone
    const r = ctx.root.getBoundingClientRect();
    if (r.top < 0 || r.top > (v === 'run' ? 8 : innerHeight * 0.6)) ctx.root.scrollIntoView({ block: 'start' });
  }
}

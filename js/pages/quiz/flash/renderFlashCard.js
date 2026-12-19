// One card of the session, drawn as the top of a deck (a thin round progress bar above, up to
// two cards peeking out below; the swipe hint only on the first card). Tap the card, Show answer, Space or Enter flips it; after the flip
// Knew it / Didn't know (buttons, a swipe right or left on touch, or the right and left arrow
// keys) grade it and the next card appears.
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { flashCardHtml } from './flashCardHtml.js';
import { gradeCard } from './gradeCard.js';
import { bindFlashSwipe } from './bindFlashSwipe.js';
import { saveFlashSession } from './saveFlashSession.js';
import { fitFlash } from './fitFlash.js';

export function renderFlashCard(ctx) {
  const { s } = ctx;
  const q = ctx.byKey[s.keys[s.i]];
  ctx.setInfo(t('flash.progress', { n: fmtNum(s.i + 1), total: fmtNum(s.keys.length) }));
  const left = Math.min(2, s.keys.length - s.i - 1);
  const under = '<span class="flc-under" aria-hidden="true"></span>'.repeat(left);
  ctx.root.innerHTML = `<div class="flc flc-play">
    <div class="flc-prog" aria-hidden="true"><span style="width:${((s.i + 1) / s.keys.length) * 100}%"></span></div>
    <div class="flc-stage flc-left-${left}">${under}<div class="flc-drag">${flashCardHtml(q, s.flipped, !ctx.domainSlug)}<span class="flc-badge" aria-hidden="true"></span></div></div>
    <div class="flc-actions"></div>
    ${s.i === 0 ? `<p class="flc-keys">${t('flash.keys')}</p>` : ''}
  </div>`;
  const card = ctx.root.querySelector('.flc-card');
  const actions = ctx.root.querySelector('.flc-actions');

  const drawActions = () => {
    actions.innerHTML = s.flipped
      ? `<button type="button" class="flc-btn flc-no">${t('flash.didnt')}</button><button type="button" class="flc-btn flc-main flc-yes">${t('flash.knew')}</button>`
      : `<button type="button" class="flc-btn flc-main flc-show">${t('flash.show')}</button>`;
  };
  const flip = () => {
    s.flipped = !s.flipped;
    saveFlashSession(s);
    card.classList.toggle('flc-flipped', s.flipped);
    card.querySelector('.flc-front').inert = s.flipped;
    card.querySelector('.flc-back').inert = !s.flipped;
    drawActions();
    fitFlash(ctx.gs);
    card.focus({ preventScroll: true });
  };
  const grade = knew => { if (s.flipped) gradeCard(ctx, q, knew); };

  drawActions();
  actions.addEventListener('click', e => {
    if (e.target.closest('.flc-show')) flip();
    else if (e.target.closest('.flc-yes')) grade(true);
    else if (e.target.closest('.flc-no')) grade(false);
  });
  card.addEventListener('click', () => {
    if (card.dataset.dragged) { delete card.dataset.dragged; return; }
    if (String(getSelection?.() || '').trim() && card.contains(getSelection().anchorNode)) return;
    flip();
  });
  bindFlashSwipe(ctx.root.querySelector('.flc-drag'), card, () => s.flipped, grade);

  ctx.key = e => {
    const onControl = e.target.closest?.('button, a');
    if ((e.key === ' ' || e.key === 'Enter') && !onControl) { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight' && s.flipped) { e.preventDefault(); grade(true); }
    else if (e.key === 'ArrowLeft' && s.flipped) { e.preventDefault(); grade(false); }
  };
}

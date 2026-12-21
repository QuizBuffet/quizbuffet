// One card of the round on the card table. Wide screens: the draw pile (cards left) on the left,
// the card in the middle, the Known pile on the right, the buttons under the card, and a bottom
// row with "Round · card n of N", one progress segment per card and the key hint. Phones: the
// segments, three pills (in deck, combo, known), the card on a small stack, the buttons and the
// swipe hint. Score and combo sit in the top bar (ctx.setTop). Tap the card, Flip the card, Space
// or Enter flips it; after the flip Knew it / Didn't know (buttons, a swipe right or left on
// touch, or the right and left arrow keys) grade it and the next card appears.
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { flashCardHtml } from './flashCardHtml.js';
import { gradeCard } from './gradeCard.js';
import { bindFlashSwipe } from './bindFlashSwipe.js';
import { saveFlashSession } from './saveFlashSession.js';
import { fitFlash } from './fitFlash.js';
import { flashPill } from './flashPill.js';
import { comboMult } from './comboMult.js';

export function renderFlashCard(ctx) {
  const { s } = ctx;
  const q = ctx.byKey[s.keys[s.i]];
  const total = s.keys.length;
  const left = total - s.i;
  ctx.setInfo(t('flash.progress', { n: fmtNum(s.i + 1), total: fmtNum(total) }));
  ctx.setTop(s);
  const under = '<span class="flc-under" aria-hidden="true"></span>'.repeat(Math.min(2, left - 1));
  const segs = s.keys.map((_, i) => `<i${i <= s.i ? ' class="on"' : ''}></i>`).join('');
  const mult = `×${fmtNum(comboMult(s.combo))}`;
  ctx.root.innerHTML = `<div class="flc flc-play">
    <div class="flc-ppills">${flashPill(left, t('flash.inDeck'), 'peri')}${flashPill(mult, `<b>${fmtNum(s.combo || 0)}</b> ${t('flash.combo')}`, 'indigo')}${flashPill(s.knew, t('flash.known'), 'cream')}</div>
    <div class="flc-pile flc-pile-draw" aria-hidden="true"><span class="flc-pcard"><b class="flc-num flc-num-yellow">${fmtNum(left)}</b></span><span class="flc-plabel">${t('flash.drawPile')}</span></div>
    <div class="flc-stage flc-left-${Math.min(2, left - 1)}">${under}<div class="flc-drag">${flashCardHtml(q, s.flipped, ctx.domainName)}<span class="flc-badge" aria-hidden="true"></span></div></div>
    <div class="flc-pile flc-pile-known${s.knew ? ' flc-has' : ''}" aria-hidden="true"><span class="flc-pcard"><b class="flc-num flc-num-cream">${fmtNum(s.knew)}</b></span><span class="flc-plabel">${t('flash.knownPile')}</span></div>
    <div class="flc-actions"></div>
    <div class="flc-foot">
      <span class="flc-rlabel">${t('flash.roundCard', { r: fmtNum(s.round || 1), n: fmtNum(s.i + 1), total: fmtNum(total) })}</span>
      <span class="flc-segs" aria-hidden="true">${segs}</span>
      <span class="flc-hint flc-hint-wide">${t('flash.keysWide')}</span>
      <span class="flc-hint flc-hint-touch">${t('flash.keys')}</span>
    </div>
  </div>`;
  const card = ctx.root.querySelector('.flc-card');
  const actions = ctx.root.querySelector('.flc-actions');

  const drawActions = () => {
    actions.classList.toggle('flc-two', s.flipped);
    actions.innerHTML = s.flipped
      ? `<button type="button" class="flc-btn flc-no">${t('flash.didnt')}</button><button type="button" class="flc-btn flc-yes">${t('flash.knew')}</button>`
      : `<button type="button" class="flc-btn flc-show">${t('flash.show')}</button>`;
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

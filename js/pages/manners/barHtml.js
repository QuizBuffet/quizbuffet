// The top bar of a round and its score card: the round X, the name of the game, the sound button
// (the same one as Mental math), the score chip.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { soundBtnHtml } from '../mentalMath/soundBtnHtml.js';

export function barHtml(right) {
  return `<div class="mn-bar"><button type="button" class="mn-x" data-act="home" aria-label="${esc(t('mn.quit'))}"><span aria-hidden="true">&#10005;</span></button><p class="mn-name">${esc(t('mn.h1'))}</p>${soundBtnHtml()}<p class="mn-chip">${esc(t('mn.score', { n: right }))}</p></div>`;
}

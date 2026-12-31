// The score screen of an endless Start round, shown by I'm done (owner build notes 2026-12-30):
// the game's top bar, a gold-framed card with ROUND OVER, a headline and three stars by accuracy,
// the score large, four raised tiles (right of answered, accuracy, best combo, level), Play again
// and Back to the Other Side; then the badges just earned and the share row, as before.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { esc } from './esc.js';
import { gameBarHtml } from './gameBarHtml.js';
import { starSvg } from './starSvg.js';
import { starsOf } from './starsOf.js';
import { shareRowHtml } from './shareRowHtml.js';
import { cardShareText } from './cardShareText.js';
import { newBadgesHtml } from './newBadgesHtml.js';

export function roundOverHtml(r) {
  const total = r.total ?? r.right;
  const stars = starsOf(r.right, total);
  const acc = total ? Math.round((r.right / total) * 100) : 0;
  const starRow = [1, 2, 3].map(i => `<span class="${i <= stars ? 'mg-on' : ''}">${starSvg}</span>`).join('');
  const tile = (lab, val) => `<div class="mg-tile"><dt class="mg-lab">${esc(lab)}</dt><dd>${esc(val)}</dd></div>`;
  return `
      <div class="mg mg-over">
        ${gameBarHtml(r.lv)}
        <article class="mg-card mg-overcard" aria-labelledby="mm-card-h">
          <p class="mg-kick">${esc(t('mm.g.over'))}</p>
          <h2 class="mg-head" id="mm-card-h">${esc(t(`mm.g.head${stars}`))}</h2>
          <p class="mg-stars" role="img" aria-label="${esc(t('mm.g.stars', { n: stars }))}">${starRow}</p>
          <p class="mg-big${String(r.score).length > 9 ? ' mg-big-xl' : String(r.score).length > 6 ? ' mg-big-l' : ''}"><b>${fmtNum(r.score)}</b><span>${esc(t('mm.points', { count: r.score }))}</span></p>
          <dl class="mg-tiles mg-tiles4">
            ${tile(t('mm.right'), t('mm.of', { n: fmtNum(r.right), total: fmtNum(total) }))}
            ${tile(t('mm.g.acc'), fmtPct(acc))}
            ${tile(t('mm.g.bestCombo'), fmtNum(r.bestCombo))}
            ${tile(t('mm.levelLabel'), String(r.lv))}
          </dl>
          <button type="button" class="mg-btn mg-btn-gold" data-act="play" data-bonus="${r.bonus || ''}">${esc(t(r.bonus ? 'mm.playAgain' : 'mm.cont'))}</button>
          <a class="mg-btn" href="/skills/">${esc(t('mm.g.toSide'))}</a>
        </article>
        <div class="mg-extra">
          ${newBadgesHtml(r.badges)}
          <p class="mm-share-lead">${esc(t('mm.shareLead'))}</p>
          ${shareRowHtml(cardShareText(r, t(`mm.rank${r.rank}`)), 'challenge')}
        </div>
      </div>`;
}

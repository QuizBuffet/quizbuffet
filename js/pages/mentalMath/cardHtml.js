// The challenge scorecard (owner 2026-12-30: the part that brings new people in; the score huge in
// the middle, the day streak in a corner, the date, quizbuffet.com/mental-math at the bottom): the points big,
// longest combo right under it (owner: two numbers to brag about), right answers, level reached, rank (and a new best or new rank), the share
// buttons with the same text as the card, Play again.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';
import { shareRowHtml } from './shareRowHtml.js';
import { cardShareText } from './cardShareText.js';
import { newBadgesHtml } from './newBadgesHtml.js';
import { flame } from './flame.js';

export function cardHtml(r) {
  const rankName = t(`mm.rank${r.rank}`);
  return `
      <div class="mm-card-wrap">
        <article class="mm-card" aria-labelledby="mm-card-h">
          <div class="mm-card-top"><span class="mm-card-date">${esc(r.date)}</span><span class="mm-card-streak${r.streak ? ' mm-lit' : ''}">${flame}${esc(t('mm.cardStreak', { count: r.streak, n: fmtNum(r.streak) }))}</span></div>
          <p class="mm-kick">${esc(t(r.endless ? 'mm.cardKickerPlay' : 'mm.cardKicker'))}</p>
          <h2 id="mm-card-h" class="mm-card-n"><b>${fmtNum(r.score)}</b> <span>${esc(t('mm.points', { count: r.score }))}</span></h2>
          <p class="mm-card-combo">${esc(t('mm.cardComboLine', { count: r.bestCombo, n: fmtNum(r.bestCombo) }))}</p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('mm.newBest'))}</p>` : ''}
          <dl class="mm-card-stats">
            <div><dt>${esc(t('mm.cardRight'))}</dt><dd>${fmtNum(r.right)}</dd></div>
            <div><dt>${esc(t('mm.cardLevel'))}</dt><dd>${r.lv}</dd></div>
            ${r.endless ? '' : `<div><dt>${esc(t('mm.rankLabel'))}</dt><dd>${esc(rankName)}</dd></div>`}
          </dl>
          ${r.newRank ? `<p class="mm-flag">${esc(t('mm.newRank', { rank: rankName }))}</p>` : ''}
          ${r.endless ? '' : `<p class="mm-card-best">${esc(t('mm.cardBest', { n: fmtNum(r.best) }))}</p>`}
          <p class="mm-card-site">${esc(t('mm.cardBeat'))} <b translate="no">quizbuffet.com/mental-math</b></p>
        </article>
        <p class="mm-share-lead">${esc(t('mm.shareLead'))}</p>
        ${shareRowHtml(cardShareText(r, rankName), 'challenge')}
        ${newBadgesHtml(r.badges)}
        <div class="mm-row">
          <button type="button" class="mm-btn mm-btn-gold" data-act="${r.endless ? 'play' : 'go'}">${esc(t('mm.playAgain'))}</button>
          <button type="button" class="mm-btn" data-act="home">${esc(t('mm.home'))}</button>
        </div>
      </div>`;
}

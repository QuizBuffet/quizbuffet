// Winner screen: "Final scores", who won, the finale's survivor and bonus, the podium, the awards
// and the final leaderboard. The host can play again with the same players or go back to the
// lobby; players get the wait line and a way to practice alone. Confetti once (not with reduced
// motion).
import { PARTY } from '../../../data/party.js';
import { partySideHtml } from './partySideHtml.js';
import { partyNames } from './partyNames.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyAwardsHtml } from './partyAwardsHtml.js';
import { partyPodiumHtml } from './partyPodiumHtml.js';
import { partyConfettiHtml } from './partyConfettiHtml.js';
import { partyWaitHtml } from './partyWaitHtml.js';

export function partyOverHtml(view, host) {
  const stand = view.standWinners?.length
    ? `<p class="pt-lead">${t('party.lastStanding', { names: partyNames(view, view.standWinners), n: fmtNum(PARTY.STAND_BONUS) })}</p>` : '';
  const actions = host
    ? `<button type="button" class="pt-cta pt-cta-wide" id="next-btn" data-act="again">${t('party.again')}</button>
       <div class="pt-over-links"><button type="button" class="pt-linkbtn" data-act="lobby">${t('party.newPlayers')}</button><a class="pt-linkbtn" href="${view.backLink}">${t('party.backTest')}</a></div>`
    : `${view.conn === 'online' ? partyWaitHtml(view, 'party.waitAgain') : ''}<p class="pt-foot-note">${t('party.thanks')} <a href="${view.backLink}">${t('party.practice')}</a></p>`;
  const awards = partyAwardsHtml(view);
  return `<div class="pt-scr pt-play pt-overscr">
    <div class="pt-main">
      <p class="pt-chip-o">${t('party.overTitle')}</p>
      <p class="pt-h pt-win" role="status">${t('party.winner', { count: view.winners.length, names: partyNames(view, view.winners) })}</p>
      ${stand}
      ${partyPodiumHtml(view)}
      ${awards ? `<section class="pt-panel pt-awards">${awards}</section>` : ''}
      ${partyConfettiHtml()}
    </div>
    <div class="pt-foot">${actions}</div>
    ${partySideHtml(view)}
  </div>`;
}

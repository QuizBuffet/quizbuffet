// Winner screen: who won, the finale's survivor and bonus, final scores. The host can play
// again with the same players or go back to the lobby; players get a way to practice alone.
import { PARTY } from '../../../data/party.js';
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { partyNames } from './partyNames.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyAwardsHtml } from './partyAwardsHtml.js';
import { partyPodiumHtml } from './partyPodiumHtml.js';
import { partyConfettiHtml } from './partyConfettiHtml.js';
import { partyWaitHtml } from './partyWaitHtml.js';

export function partyOverHtml(view, host) {
  const stand = view.standWinners?.length
    ? `<p class="party-line">${t('party.lastStanding', { names: partyNames(view, view.standWinners), n: fmtNum(PARTY.STAND_BONUS) })}</p>` : '';
  const actions = host
    ? `<button type="button" class="next-btn" id="next-btn" data-act="again">${t('party.again')}</button>
       <button type="button" class="party-link-btn" data-act="lobby">${t('party.newPlayers')}</button>
       <p class="party-line"><a href="${view.backLink}">${t('party.backTest')}</a></p>`
    : `${view.conn === 'online' ? partyWaitHtml(view, 'party.waitAgain') : ''}<p class="party-line">${t('party.thanks')} <a href="${view.backLink}">${t('party.practice')}</a></p>`;
  return `<p class="party-head">${t('party.overTitle')}</p>
    <p class="party-big" role="status">${t('party.winner', { count: view.winners.length, names: partyNames(view, view.winners) })}</p>
    ${stand}
    ${partyAwardsHtml(view)}${partyPodiumHtml(view)}${partyConfettiHtml()}
    <div class="party-live">${partyPlayersHtml(view)}</div>
    ${actions}`;
}

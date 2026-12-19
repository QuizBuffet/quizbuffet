// Before the finale: Last player standing rules (Sudden Death: one miss and you are out).
import { PARTY } from '../../../data/party.js';
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyWaitHtml } from './partyWaitHtml.js';
import { partyHostNextHtml } from './partyHostNextHtml.js';

export function partyStandIntroHtml(view, host) {
  const go = host ? partyHostNextHtml(view, t('party.standStart')) : partyWaitHtml(view);
  return `<h2 class="party-big">${t('party.standTitle')}</h2>
    <ul class="party-rules">
      <li>${t(view.conn === 'pass' ? 'party.standRulePass' : 'party.standRule1')}</li>
      <li>${t('party.standRule2')}</li>
      <li>${t('party.standRule3', { n: fmtNum(PARTY.STAND_BONUS) })}</li>
    </ul>${go}
    <div class="party-live">${partyPlayersHtml(view)}</div>`;
}

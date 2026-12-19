// Before the finale: Last player standing rules (Sudden Death: one miss and you are out).
import { PARTY } from '../../../data/party.js';
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyStandIntroHtml(view, host) {
  const go = host ? `<button type="button" class="next-btn" id="next-btn" data-act="next">${t('party.standStart')}</button>` : `<p class="party-line">${t('party.waitHost')}</p>`;
  return `<h2 class="party-big">${t('party.standTitle')}</h2>
    <ul class="party-rules">
      <li>${t(view.conn === 'pass' ? 'party.standRulePass' : 'party.standRule1')}</li>
      <li>${t('party.standRule2')}</li>
      <li>${t('party.standRule3', { n: fmtNum(PARTY.STAND_BONUS) })}</li>
    </ul>${go}
    <div class="party-live">${partyPlayersHtml(view)}</div>`;
}

// The scoring rules as short pills (pick screen, phone lobby): easy and spicy values, the speed
// bonus, the combo and the last question, each number from js/data/party.js.
import { PARTY } from '../../../data/party.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { fmtPct } from '../../../i18n/fmtPct.js';
import { t } from '../../../i18n/t.js';

export function partyRulePillsHtml() {
  const pill = (tone, n, label) => `<li class="pt-pill"><span class="pt-num pt-num-${tone}">${n}</span>${label}</li>`;
  return `<ul class="pt-rpills">
    ${pill('yellow', fmtNum(PARTY.VALUES.easy), t('party.pillEasy'))}
    ${pill('orange', fmtNum(PARTY.VALUES.hard), t('party.pillSpicy'))}
    ${pill('teal', `+${fmtPct(PARTY.SPEED_MAX * 100)}`, t('party.pillSpeed'))}
    ${pill('green', `×${fmtNum(PARTY.COMBO_X)}`, t('party.pillCombo', { n: fmtNum(PARTY.COMBO_AT) }))}
    ${pill('peri', `×${fmtNum(PARTY.LAST_X)}`, t('party.pillLast'))}
  </ul>`;
}

// Combo badge beside a player on a hot streak (PARTY.COMBO_AT or more wins in a row): the flame
// and the multiplier their next win gets ("x2"). Text for screen readers says it in words.
import { PARTY } from '../../../data/party.js';
import { PARTY_FLAME } from './partyFlame.js';
import { t } from '../../../i18n/t.js';

export function partyComboHtml(streak) {
  if (!streak || streak < PARTY.COMBO_AT - 1) return '';
  return `<span class="party-combo" title="${t('party.comboAria', { n: streak })}">${PARTY_FLAME}<span aria-hidden="true">${streak >= PARTY.COMBO_AT ? `x${PARTY.COMBO_X}` : streak}</span><span class="party-sr">${t('party.comboAria', { n: streak })}</span></span>`;
}

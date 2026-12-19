// The points line on a reveal: "+300 +120 speed x2 combo x2 last question" when a player scored,
// the +total flying toward the scoreboard (CSS; still with reduced motion).
import { fmtNum } from '../../../i18n/fmtNum.js';
import { PARTY } from '../../../data/party.js';
import { PARTY_FLAME } from './partyFlame.js';
import { t } from '../../../i18n/t.js';

export function partyGainHtml(r) {
  if (!r?.winner || !r.gained) return '';
  const bits = [`<span class="party-pts-base">+${fmtNum(r.base ?? r.gained)}</span>`];
  if (r.speed) bits.push(`<span class="party-pts-speed">${t('party.ptsSpeed', { n: fmtNum(r.speed) })}</span>`);
  if (r.combo) bits.push(`<span class="party-pts-combo">${PARTY_FLAME}${t('party.ptsCombo', { x: fmtNum(PARTY.COMBO_X) })}</span>`);
  if (r.double) bits.push(`<span class="party-pts-double">${t('party.ptsDouble', { x: fmtNum(PARTY.LAST_X) })}</span>`);
  return `<p class="party-pts">${bits.join(' ')} <strong class="party-pts-total">= ${fmtNum(r.gained)}</strong></p>`;
}

// "How you score" panel, shown once in the lobby (online, as a player, and pass the phone): one
// row per rule with its number badge, every number from js/data/party.js: value by difficulty,
// speed bonus, combo from the COMBO_AT-th win in a row, last question doubled.
import { PARTY } from '../../../data/party.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { fmtPct } from '../../../i18n/fmtPct.js';
import { t } from '../../../i18n/t.js';

export function partyScoringHtml() {
  const v = PARTY.VALUES;
  const row = (tone, badge, text) => `<li><span class="pt-num pt-num-${tone}">${badge}</span><span>${text}</span></li>`;
  return `<section class="pt-panel pt-scoring"><h2 class="pt-kick">${t('party.scoringTitle')}</h2><ul class="pt-rules">
    ${row('yellow', fmtNum(v.easy), t('party.scoreBase', { easy: fmtNum(v.easy), hard: fmtNum(v.hard) }))}
    ${row('teal', `+${fmtPct(PARTY.SPEED_MAX * 100)}`, t('party.scoreSpeed', { pct: fmtNum(PARTY.SPEED_MAX * 100), s: fmtNum(PARTY.SPEED_FULL_MS / 1000) }))}
    ${row('green', `×${fmtNum(PARTY.COMBO_X)}`, t('party.scoreCombo', { n: fmtNum(PARTY.COMBO_AT), x: fmtNum(PARTY.COMBO_X) }))}
    ${row('orange', `×${fmtNum(PARTY.LAST_X)}`, t('party.scoreLast'))}
  </ul></section>`;
}

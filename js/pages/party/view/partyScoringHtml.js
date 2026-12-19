// The scoring rules, shown once in the lobby (online and pass the phone): value by difficulty,
// speed bonus, combo, last question doubled.
import { PARTY } from '../../../data/party.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyScoringHtml() {
  const v = PARTY.VALUES;
  return `<details class="party-scoring" open><summary>${t('party.scoringTitle')}</summary><ul class="party-rules">
    <li>${t('party.scoreBase', { easy: fmtNum(v.easy), hard: fmtNum(v.hard) })}</li>
    <li>${t('party.scoreSpeed', { pct: fmtNum(PARTY.SPEED_MAX * 100), s: fmtNum(PARTY.SPEED_FULL_MS / 1000) })}</li>
    <li>${t('party.scoreCombo', { n: fmtNum(PARTY.COMBO_AT), x: fmtNum(PARTY.COMBO_X) })}</li>
    <li>${t('party.scoreLast')}</li>
  </ul></details>`;
}

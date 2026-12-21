// Before the finale: Last player standing rules (Sudden Death: one miss and you are out) on a
// ticket with numbered rules, the host's Next or the wait line, and the leaderboard.
import { PARTY } from '../../../data/party.js';
import { partySideHtml } from './partySideHtml.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyWaitHtml } from './partyWaitHtml.js';
import { partyHostNextHtml } from './partyHostNextHtml.js';

export function partyStandIntroHtml(view, host) {
  const go = host ? partyHostNextHtml(view, t('party.standStart')) : partyWaitHtml(view);
  const rules = [t(view.conn === 'pass' ? 'party.standRulePass' : 'party.standRule1'), t('party.standRule2'), t('party.standRule3', { n: fmtNum(PARTY.STAND_BONUS) })];
  return `<div class="pt-scr pt-play pt-standscr">
    <div class="pt-main">
      <section class="pt-ticket pt-room pt-stand-card"><div class="pt-room-copy">
        <p class="pt-kick pt-kick-or">${t('party.finaleKicker')}</p>
        <h2 class="pt-h2">${t('party.standTitle')}</h2>
        <ol class="pt-rules pt-rules-ink">${rules.map((r, i) => `<li><span class="pt-num pt-num-${['yellow', 'teal', 'orange'][i]}">${fmtNum(i + 1)}</span><span>${r}</span></li>`).join('')}</ol>
      </div></section>
    </div>
    <div class="pt-foot">${go}</div>
    ${partySideHtml(view)}
  </div>`;
}

// Learn the letters: every Learn group in order with its characters and codes (tap one to hear
// it), Passed on the groups this browser passed, and Practice to play a Read it round on it.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { learnGroups } from './learnGroups.js';
import { charCode } from './charCode.js';
import { charName } from './charName.js';
import { codeHtml } from './codeHtml.js';

export function learnHtml(store) {
  const rows = learnGroups().map((grp, i) => {
    const passed = i < (store.lv || 0);
    const chars = grp.chars.map(ch => `<li><button type="button" class="mc-hear" data-hear="${esc(ch)}" aria-label="${esc(t('mc.hear'))}"><b>${charName(ch)}</b>${codeHtml(charCode(ch))}</button></li>`).join('');
    return `<li class="mc-group${passed ? ' mc-passed' : ''}">
          <p class="mc-gname"><b>${esc(t('mc.groupN', { n: i + 1 }))}</b> <span>${esc(t(`mc.kind.${grp.kind}`))}</span>${passed ? ` <span class="mm-check">&#10003; ${esc(t('mc.passed'))}</span>` : ''}</p>
          <ul class="mc-chars">${chars}</ul>
          <button type="button" class="mm-btn mm-btn-gold" data-act="practice" data-g="${i}">${esc(t('mc.practice'))}</button>
        </li>`;
  }).join('');
  return `
      <div class="mc-learn">
        <h2 class="mm-h">${esc(t('mc.mode.learn'))}</h2>
        <p class="mc-lead">${esc(t('mc.learnLead'))}</p>
        <ol class="mc-groups">${rows}</ol>
        <div class="mm-row"><button type="button" class="mm-btn" data-act="home">${esc(t('mc.back'))}</button></div>
      </div>`;
}

// The end of a round: right out of the round, the best, a level-up line when a Learn group was
// passed, Play again and Home, and every question with the player's answer and the right one.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { learnGroups } from './learnGroups.js';
import { rightOf } from './rightOf.js';
import { answerText } from './answerText.js';
import { charName } from './charName.js';

export function resultHtml(r) {
  const rows = r.qs.map((q, i) => {
    const ok = rightOf(q, r.got[i]);
    const ask = q.kind === 'cipher' ? `<b lang="en">${esc(q.text)}</b> = <b lang="en">${esc(q.ans)}</b>` : `<b>${charName(q.ch)}</b> = ${esc(answerText({ kind: 'tap' }, q.code))}`;
    return `<li class="${ok ? 'at-ok' : 'at-no'}"><p class="at-right">${ask}</p><p class="at-yours"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t('mc.revYours', { a: answerText(q, r.got[i]) }))}</p></li>`;
  }).join('');
  const next = r.levelUp && r.g + 1 < learnGroups().length ? learnGroups()[r.g + 1].chars.join(' ') : '';
  return `
      <div class="mm-card-wrap">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(r.name)}</span><span>quizbuffet.com/skills/morse</span></p>
          <p class="mm-card-n"><b>${r.right}</b><span>${esc(t('mc.ofTotal', { total: r.total }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('mc.newBest'))}</p>` : ''}
          ${r.levelUp ? `<p class="mm-flag">${esc(next ? t('mc.levelUp', { chars: next }) : t('mc.allPassed'))}</p>` : ''}
          ${r.passMiss ? `<p class="mm-card-best">${esc(t('mc.passNeed', { n: r.pass }))}</p>` : ''}
          <p class="mm-card-best">${esc(t('mc.best', { right: r.best, total: r.total }))}</p>
        </div>
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="again">${esc(t('mc.again'))}</button><button type="button" class="mm-btn" data-act="home">${esc(t('mc.home'))}</button></div>
        <details class="at-rev" open><summary>${esc(t('mc.review'))}</summary><ol>${rows}</ol></details>
      </div>`;
}

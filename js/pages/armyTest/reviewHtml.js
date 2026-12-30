// Every question of the sitting with the player's answer and the right one (icons and words, not
// colour alone), and the site's Report control on each (question_id iq-test/<part>#<id>).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { promptHtml } from './promptHtml.js';
import { answerText } from './answerText.js';
import { rightOf } from './rightOf.js';

export function reviewHtml(parts) {
  return parts.map(p => `
        <details class="at-rev">
          <summary>${esc(t(`at.part.${p.id}`))}: ${esc(t('at.partScore', { right: p.items.filter((x, i) => rightOf(x, p.got[i])).length, total: p.items.length }))}</summary>
          <ol>${p.items.map((x, i) => {
            const ok = rightOf(x, p.got[i]);
            return `<li class="${ok ? 'at-ok' : 'at-no'}">${promptHtml(p.id, x)}
              <p class="at-yours"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'at.yoursRight' : 'at.yoursWrong', { a: answerText(p.id, x, p.got[i]) }))}</p>
              ${ok ? '' : `<p class="at-right">${esc(t('at.rightIs', { a: answerText(p.id, x, x.ans) }))}</p>`}
              ${reportQuestionHtml({ _storageKey: `iq-test--${p.id}`, id: x.id })}</li>`;
          }).join('')}</ol>
        </details>`).join('');
}

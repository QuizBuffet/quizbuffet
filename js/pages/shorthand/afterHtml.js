// What the player sees after answering: right or not quite (icon and words), the answer they gave
// and the right one, the judge's reason on a drawing, Next (or See results), and the site's Report
// control (question_id shorthand/<lesson>#<item>).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { itemName } from './itemName.js';
import { unitOf } from './unitOf.js';

export function afterHtml(run) {
  const q = run.qs[run.i], last = run.last;
  const lastQ = run.i + 1 >= run.qs.length;
  let detail = '';
  if (q.k === 'write') detail = `<p class="mm-work">${esc(t(`sh.fb.${last.why}`))}</p>`;
  else if (!last.ok) detail = `<p class="mm-work">${esc(t('sh.yours', { a: q.k === 'pick' ? t('sh.choiceN', { n: last.pick + 1 }) : itemName(q.choices[last.pick]) }))}</p><p class="mm-work">${esc(t('sh.answerIs', { a: itemName(q.item) }))}</p>`;
  return `<div class="mm-after sh-after" role="status">
          <p class="mm-verdict ${last.ok ? 'mm-ok' : 'mm-no'}"><span aria-hidden="true">${last.ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(last.ok ? 'sh.right' : 'sh.wrong'))}</p>
          ${detail}
          <div class="sh-foot"><button type="button" class="mm-btn mm-btn-gold" data-act="next" id="sh-next">${esc(t(lastQ ? 'sh.finish' : 'sh.next'))}</button></div>
          ${reportQuestionHtml({ _storageKey: `shorthand--${unitOf(q.item).id}`, id: q.item })}
        </div>`;
}

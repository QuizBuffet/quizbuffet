// After an answer: right or not in words and icons (never colour alone), what the player answered,
// the right answer with its code, Next (or See your score on the last one) and Report.
import { t } from '../../i18n/t.js';
import { MORSE } from '../../data/morse.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { rightOf } from './rightOf.js';
import { answerText } from './answerText.js';
import { codeHtml } from './codeHtml.js';
import { charName } from './charName.js';

export function afterHtml(q, run) {
  const got = run.got[run.i], ok = rightOf(q, got);
  const yours = q.kind === 'read' ? t('mc.youPicked', { a: got }) : q.kind === 'tap' ? t('mc.youSent', { a: answerText(q, got) }) : t('mc.youTyped', { a: answerText(q, got) });
  const right = q.kind === 'cipher'
    ? `<p class="mm-work">${esc(t('mc.decodesTo', { text: q.text }))} <b lang="en">${esc(q.ans)}</b></p>`
    : `<p class="mm-work"><b>${charName(q.ch)}</b> ${codeHtml(q.code)}</p>`;
  const last = run.i + 1 >= run.qs.length;
  const sk = run.mode === 'cipher' ? 'morse--cipher' : `morse--${q.kind}`;
  return `<div class="mm-after mc-after" aria-live="polite">
          <p class="mm-typed">${esc(yours)}</p>
          <p class="mm-verdict ${ok ? 'mm-ok' : 'mm-no'}"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'mc.right' : 'mc.wrong'))}</p>
          ${right}
          <button type="button" class="mm-btn mm-btn-gold" id="mc-next" data-act="next">${esc(t(last ? 'mc.seeScore' : 'mc.next'))}</button>
          ${reportQuestionHtml({ _storageKey: sk, id: q.id })}
        </div>`;
}

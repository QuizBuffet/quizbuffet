// After an answer: the verdict in words with an icon, the right answer (and what was typed or
// picked when it was wrong), the worked steps for this exact question, and Next question.
import { t } from '../../i18n/t.js';
import { sntEsc } from './sntEsc.js';
import { sntStepText } from './sntStepText.js';
import { SNT_ICONS } from './sntIcons.js';

export function sntResultHtml(ctx) {
  if (!ctx.done) return '';
  const q = ctx.q;
  const right = ctx.right;
  const given = ctx.mode[ctx.drill] === 'type' && q.input !== 'choice' ? ctx.typed.trim() : ctx.picked;
  return `<div class="snt-result ${right ? 'snt-ok' : 'snt-no'}">
    <p class="snt-verdict" tabindex="-1">${right ? SNT_ICONS.right : SNT_ICONS.wrong}<span>${t(right ? 'snt.right' : 'snt.wrong')}</span></p>
    <p class="snt-answer">${t('snt.correctIs', { answer: `<strong>${sntEsc(q.answer)}</strong>` })}</p>
    ${right ? '' : `<p class="snt-given">${t('snt.youSaid', { answer: sntEsc(given) })}</p>`}
    <h3 class="snt-how">${t('snt.howTitle')}</h3>
    <ol class="snt-steps">${q.steps.map(s => `<li>${sntStepText(s)}</li>`).join('')}</ol>
    <button type="button" class="snt-next" data-next>${t('snt.next')}</button>
  </div>`;
}

// The quiz's questions under the result: right or missed, the right answer, the student's choice
// (or that time ran out first), the copy-credit marker and Report this question.
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { formatQuizText } from '../../utils/formatQuizText.js';
import { t } from '../../i18n/t.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';

export function classReviewHtml(ctx) {
  const items = ctx.qs.map((q, i) => {
    const right = q.answers.find(a => a.id === q.correct);
    const ok = ctx.run.res[i] === 1;
    const chosen = ctx.run.chosen[i];
    const mine = ok ? '' : ` ${chosen ? t('daily.yourAnswer', { letter: chosen.toUpperCase() }) : t('teach.notAnswered')}`;
    return `<li class="dl-review-item"${questionRefAttr(q)}>
        <p class="dl-mark">${ok ? `\u25A0 ${t('daily.markRight')}` : `\u25A1 ${t('daily.markMissed')}`}</p>
        ${signImgHtml(q, { cls: 'q-sign-sm' })}<p class="question-text">${formatQuizText(q.text)}</p>
        <p class="dl-line">${t('daily.rightAnswer', { answer: `${q.correct.toUpperCase()}. ${formatQuizText(right ? right.text : '')}` })}${mine}</p>
        ${reportQuestionHtml(q)}
      </li>`;
  }).join('');
  return `<h2 class="dl-review-title">${t('teach.reviewTitle')}</h2><ol class="dl-review">${items}</ol>`;
}

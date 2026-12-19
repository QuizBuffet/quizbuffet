// Today's questions under the result: each one right or missed, the right answer, the missed
// choice, and the copy-credit marker. Shown only after the counted run is over.
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { formatQuizText } from '../../utils/formatQuizText.js';
import { t } from '../../i18n/t.js';

export function dailyReviewHtml(ctx) {
  const items = ctx.qs.map((q, i) => {
    const right = q.answers.find(a => a.id === q.correct);
    const ok = ctx.run.res[i] === 1;
    const mine = ok ? '' : ` ${t('daily.yourAnswer', { letter: String(ctx.run.chosen[i] || '').toUpperCase() })}`;
    return `<li class="dl-review-item"${questionRefAttr(q)}>
        <p class="dl-mark">${ok ? `\u25A0 ${t('daily.markRight')}` : `\u25A1 ${t('daily.markMissed')}`}</p>
        <p class="question-text">${formatQuizText(q.text)}</p>
        <p class="dl-line">${t('daily.rightAnswer', { answer: `${q.correct.toUpperCase()}. ${formatQuizText(right ? right.text : '')}` })}${mine}</p>
        ${reportQuestionHtml(q)}
      </li>`;
  }).join('');
  return `<h2 class="dl-review-title">${t('daily.reviewTitle')}</h2><ol class="dl-review">${items}</ol>`;
}

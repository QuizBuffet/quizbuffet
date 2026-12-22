// Today's columns on the late edition: each question of the counted run with a check or a cross
// and the words Right or Missed, the right answer, the missed choice, Report, and the copy-credit
// marker. Shown only after the counted run is over.
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { formatQuizText } from '../../utils/formatQuizText.js';
import { CHECK, CROSS } from './dbfIcons.js';
import { t } from '../../i18n/t.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';

export function dailyReviewHtml(ctx) {
  const items = ctx.qs.map((q, i) => {
    const at = id => q.answers.findIndex(a => a.id === id);
    const right = q.answers[at(q.correct)];
    const ok = ctx.run.res[i] === 1;
    const pick = at(ctx.run.chosen[i]);
    const mine = ok || pick < 0 ? '' : ` <span>${t('daily.yourAnswer', { letter: String.fromCharCode(65 + pick) })}</span>`;
    return `<li class="dbf-col-item"${questionRefAttr(q)}>
        <span class="dbf-mark ${ok ? 'is-r' : 'is-m'}">${ok ? CHECK : CROSS}<span class="dbf-sr">${t(ok ? 'daily.markRight' : 'daily.markMissed')}</span></span>
        <div>${signImgHtml(q, { cls: 'q-sign-sm' })}<p class="dbf-col-q">${formatQuizText(q.text)}</p>
        <p class="dbf-col-a">${t('daily.rightAnswer', { answer: `${String.fromCharCode(65 + at(q.correct))}. ${formatQuizText(right ? right.text : '')}` })}${mine}</p>
        ${reportQuestionHtml(q)}</div>
      </li>`;
  }).join('');
  return `<h3 class="dbf-lab dbf-cols-t">${t('daily.columns')}</h3><ol class="dbf-cols-list">${items}</ol>`;
}

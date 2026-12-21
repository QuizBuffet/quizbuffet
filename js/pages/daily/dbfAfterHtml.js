// Under the answered boxes: the verdict (icon and words), why the right answer is right, why a
// wrong pick is wrong, the other choices folded away, and Report this question.
import { formatQuizText } from '../../utils/formatQuizText.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { CHECK, CROSS } from './dbfIcons.js';
import { t } from '../../i18n/t.js';

export function dbfAfterHtml(q, chosen) {
  const letter = id => String.fromCharCode(65 + q.answers.findIndex(a => a.id === id));
  const why = (a, label) => `<p class="dbf-why"><b>${label ? `${label}: ` : ''}${letter(a.id)}. ${formatQuizText(a.text)}</b> ${formatQuizText(q.explanations[a.id] || '')}</p>`;
  const right = q.answers.find(a => a.id === q.correct);
  const mine = chosen !== q.correct ? q.answers.find(a => a.id === chosen) : null;
  const rest = q.answers.filter(a => a !== right && a !== mine);
  const verdict = mine || !right ? `<p class="dbf-verdict is-m">${CROSS}<span>${t('daily.wrong', { letter: letter(q.correct) })}</span></p>`
    : `<p class="dbf-verdict is-r">${CHECK}<span>${t('daily.right')}</span></p>`;
  return `<div class="dbf-after"${questionRefAttr(q)}>${verdict}
    <h3 class="dbf-lab">${t('daily.why')}</h3>
    ${right ? why(right, '') : ''}${mine ? why(mine, t('daily.yourPick')) : ''}
    ${rest.length ? `<details class="dbf-others"><summary>${t('daily.others')}</summary>${rest.map(a => why(a, '')).join('')}</details>` : ''}
    ${reportQuestionHtml(q)}</div>`;
}

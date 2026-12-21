// The four answer boxes, A to D in the written order (the daily never shuffles: its wrong-answer
// note names the letter). Before Check: buttons with aria-pressed for the pick. After: disabled,
// the right one and a wrong pick marked with an icon and words, never colour alone.
import { formatQuizText } from '../../utils/formatQuizText.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { dbfEsc } from './dbfEsc.js';
import { CHECK, CROSS } from './dbfIcons.js';
import { t } from '../../i18n/t.js';

export function dbfOptsHtml(q, chosen = null, answered = false) {
  const ref = questionRefAttr(q);
  return q.answers.map((a, i) => {
    const letter = String.fromCharCode(65 + i);
    const right = answered && a.id === q.correct;
    const wrong = answered && !right && a.id === chosen;
    const tag = right ? `${CHECK}<span>${t(a.id === chosen ? 'daily.rightPick' : 'daily.rightTag')}</span>` : wrong ? `${CROSS}<span>${t('daily.yourPick')}</span>` : '';
    const words = right ? t(a.id === chosen ? 'daily.rightPick' : 'daily.rightTag') : wrong ? t('daily.yourPick') : '';
    const label = `${t('quiz.answerAria', { letter, text: dbfEsc(a.text) })}${words ? `, ${words}` : ''}`;
    const state = answered ? ' disabled' : ` aria-pressed="${a.id === chosen}"`;
    const code = a.code ? `<pre class="dbf-code">${dbfEsc(a.code)}</pre>` : '';
    return `<button type="button" class="dbf-opt${right ? ' is-right' : wrong ? ' is-wrong' : ''}" data-id="${a.id}"${ref}${state} aria-label="${label}">
      <span class="dbf-let" translate="no">${letter}</span><span class="dbf-otext">${formatQuizText(a.text)}${code}</span>${tag ? `<span class="dbf-tag">${tag}</span>` : ''}</button>`;
  }).join('');
}

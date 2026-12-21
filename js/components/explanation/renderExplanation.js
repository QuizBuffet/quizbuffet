// Shows why each answer is correct or wrong after the user submits an answer
import { formatQuizText } from '../../utils/formatQuizText.js';
import { t } from '../../i18n/t.js';
import { questionRefAttr } from '../copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../reportQuestion/reportQuestionHtml.js';
import { askFriendHtml } from '../askFriend/askFriendHtml.js';
import { whyLinkHtml } from '../whyLink/whyLinkHtml.js';
import { orderedAnswers } from '../question/orderedAnswers.js';

// order: the display order the choices were shown in (omitted = written order), so each
// explanation carries the same letter as its button. opts.why: practice only, adds the "Why?"
// link to the question's own domain page and the Ask a friend row (Sudden Death, Daily,
// class links leave both off).
export function renderExplanation(question, onNext, order, opts = {}) {
  const items = orderedAnswers(question, order).map(a => {
    const isCorrect = a.id === question.correct;
    const cls = isCorrect ? 'explanation-correct' : 'explanation-wrong';
    const mark = isCorrect ? '✓' : '✗';
    return `
      <div class="explanation-item">
        <span class="${cls}">${mark} ${a.letter}. ${formatQuizText(a.text)}</span>
        <small>${formatQuizText(question.explanations[a.id])}</small>
      </div>`;
  }).join('');

  const report = reportQuestionHtml(question);

  const el = document.getElementById('explanation');
  el.innerHTML =
    `<button class="next-btn" id="next-btn">${t('quiz.next')}</button>
     <div class="explanation"${questionRefAttr(question)}>${items}</div>
     ${opts.why ? whyLinkHtml(question) : ''}
     ${opts.why ? askFriendHtml(question, 'after_answer') : ''}
     ${report}`;

  document.getElementById('next-btn').addEventListener('click', onNext);

  // Only scroll if the Next button is below the viewport, otherwise the page jumps for no reason
  const btn = document.getElementById('next-btn');
  if (btn.getBoundingClientRect().bottom > window.innerHeight) {
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

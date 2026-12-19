// Shows why each answer is correct or wrong after the user submits an answer
import { formatQuizText } from '../../utils/formatQuizText.js';
import { t } from '../../i18n/t.js';
import { questionRefAttr } from '../copyCredit/questionRefAttr.js';

export function renderExplanation(question, onNext) {
  const items = question.answers.map(a => {
    const isCorrect = a.id === question.correct;
    const cls = isCorrect ? 'explanation-correct' : 'explanation-wrong';
    const mark = isCorrect ? '✓' : '✗';
    return `
      <div class="explanation-item">
        <span class="${cls}">${mark} ${formatQuizText(a.text)}</span>
        <small>${formatQuizText(question.explanations[a.id])}</small>
      </div>`;
  }).join('');

  const subject = encodeURIComponent(t('quiz.reportSubject', { id: question.id }));
  const body    = encodeURIComponent(t('quiz.reportBody', { id: question.id }));
  const report  = `<a class="report-link" href="mailto:artivicolab@gmail.com?subject=${subject}&body=${body}">${t('quiz.report')}</a>`;

  const el = document.getElementById('explanation');
  el.innerHTML =
    `<button class="next-btn" id="next-btn">${t('quiz.next')}</button>
     <div class="explanation"${questionRefAttr(question)}>${items}</div>
     ${report}`;

  document.getElementById('next-btn').addEventListener('click', onNext);

  // Only scroll if the Next button is below the viewport, otherwise the page jumps for no reason
  const btn = document.getElementById('next-btn');
  if (btn.getBoundingClientRect().bottom > window.innerHeight) {
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// Shows why each answer is correct or wrong after the user submits an answer
import { formatQuizText } from '../../utils/formatQuizText.js';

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

  const subject = encodeURIComponent(`QuizBuffet - Question report: ${question.id}`);
  const body    = encodeURIComponent(`Question ID: ${question.id}\n\nIssue:\n`);
  const report  = `<a class="report-link" href="mailto:artivicolab@gmail.com?subject=${subject}&body=${body}">Report this question</a>`;

  const el = document.getElementById('explanation');
  el.innerHTML =
    `<button class="next-btn" id="next-btn">Next Question →</button>
     <div class="explanation">${items}</div>
     ${report}`;

  document.getElementById('next-btn').addEventListener('click', onNext);

  // Only scroll if the Next button is below the viewport, otherwise the page jumps for no reason
  const btn = document.getElementById('next-btn');
  if (btn.getBoundingClientRect().bottom > window.innerHeight) {
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

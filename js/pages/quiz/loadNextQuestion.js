// Advances through the session queue: called recursively via handleAnswer callback until queue is exhausted
import { renderQuestion } from '../../components/question/renderQuestion.js';
import { renderResults } from './renderResults.js';
import { handleAnswer } from './handleAnswer.js';
import { startTimer } from '../../utils/questionTimer.js';
import { t } from '../../i18n/t.js';

export function loadNextQuestion(queue, index, domainSlug, domainName, backLink, totalCount) {
  if (index >= queue.length) {
    renderResults(queue, domainSlug, backLink, totalCount);
    return;
  }

  const remaining = queue.length - index;
  document.getElementById('quiz-meta').innerHTML =
    `<span>${t('quiz.remaining', { name: domainName, count: remaining })}</span>
     <span class="kbd-hint">${t('quiz.kbdHint')}</span>`;

  document.getElementById('explanation').innerHTML = '';

  const q = queue[index];
  startTimer();
  renderQuestion(q, chosen =>
    handleAnswer(q, chosen, domainSlug, totalCount, () =>
      loadNextQuestion(queue, index + 1, domainSlug, domainName, backLink, totalCount),
      q._storageKey  // per-question domain key for saves; undefined = same as session key
    ),
    domainSlug
  );
}

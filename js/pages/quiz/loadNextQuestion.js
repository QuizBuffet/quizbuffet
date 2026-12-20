// Advances through the session queue: called recursively via handleAnswer callback until queue is exhausted
import { renderQuestion } from '../../components/question/renderQuestion.js';
import { renderResults } from './renderResults.js';
import { handleAnswer } from './handleAnswer.js';
import { startTimer } from '../../utils/questionTimer.js';
import { t } from '../../i18n/t.js';
import { askFriendHtml } from '../../components/askFriend/askFriendHtml.js';
import { shownOrder } from '../../state/shownOrder.js';
import { renderPracticeNotes } from './renderPracticeNotes.js';
import { resolveStub } from '../../loader/resolveStub.js';
import { fillQueue } from '../../loader/fillQueue.js';
import { awaitQuestion } from './awaitQuestion.js';
import { clearWrongAnswer } from '../../state/clearWrongAnswer.js';
import { mountStarButton } from '../../components/starred/mountStarButton.js';

export function loadNextQuestion(queue, index, domainSlug, domainName, backLink, totalCount) {
  const again = () => loadNextQuestion(queue, index, domainSlug, domainName, backLink, totalCount);
  if (index >= queue.length) {
    // The results list every question's text: stubs (loadQuizPool) still to load are fetched first.
    if (queue.some(q => q._stub)) { awaitQuestion(fillQueue(queue), again); return; }
    renderPracticeNotes(null);
    renderResults(queue, domainSlug, backLink, totalCount);
    return;
  }
  // A stub: its chunk is fetched (usually already prefetched below), then this runs again.
  if (queue[index]._stub) {
    awaitQuestion(resolveStub(queue[index]).catch(() => null).then(q => {
      if (q) queue[index] = q; else queue.splice(index, 1);
    }), again);
    return;
  }

  const remaining = queue.length - index;
  document.getElementById('quiz-meta').innerHTML =
    `<span>${t('quiz.remaining', { name: domainName, count: remaining })}</span>`;
  renderPracticeNotes(domainSlug);

  const q = queue[index];
  // "Ask a friend" sits under the choices until the answer; renderExplanation then redraws it.
  document.getElementById('explanation').innerHTML = askFriendHtml(q, 'before_answer');

  // A fresh choice order each time the question is shown (kept through a reload, see shownOrder).
  const order = shownOrder(domainSlug, q);
  startTimer();
  renderQuestion(q, chosen =>
    handleAnswer(q, chosen, domainSlug, totalCount, () => {
      // Next: the explanation is done with, so a reload must not show it again.
      clearWrongAnswer(domainSlug);
      loadNextQuestion(queue, index + 1, domainSlug, domainName, backLink, totalCount);
    },
      q._storageKey,  // per-question domain key for saves; undefined = same as session key
      order
    ),
    domainSlug,
    order
  );
  mountStarButton(q, domainSlug);
  // Fetch the next two questions' chunks while this one is read.
  queue.slice(index + 1, index + 3).forEach(n => resolveStub(n).catch(() => {}));
}

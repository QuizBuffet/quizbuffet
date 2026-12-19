// Waits for a question still downloading (loadNextQuestion): a short "Loading" line replaces the
// old screen so nothing can be answered twice, then `next` runs, unless the visitor has already
// left the quiz page meanwhile (its #question is no longer in the document).
import { t } from '../../i18n/t.js';

export function awaitQuestion(promise, next) {
  const el = document.getElementById('question');
  const timer = setTimeout(() => {
    if (!el?.isConnected) return;
    el.innerHTML = `<p class="quiz-meta">${t('quiz.loading')}</p>`;
    document.getElementById('answers').innerHTML = '';
    document.getElementById('explanation').innerHTML = '';
  }, 150);
  const done = () => { clearTimeout(timer); if (el?.isConnected) next(); };
  promise.then(done, done);
}

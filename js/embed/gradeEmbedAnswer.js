// Grades a tap: marks the right and the chosen answer, shows the right answer's explanation,
// Next (or See my score) and Report, and sends question_answered with mode 'embed'.
import { formatQuizText } from '../utils/formatQuizText.js';
import { trackEvent } from '../analytics/trackEvent.js';
import { renderEmbedQuestion } from './renderEmbedQuestion.js';
import { renderEmbedScore } from './renderEmbedScore.js';
import { bindEmbedReport } from './bindEmbedReport.js';

export function gradeEmbedAnswer(state, chosen, shownAt) {
  const q = state.set[state.i];
  const ok = chosen === q.r;
  if (ok) state.right++;
  const main = document.getElementById('eb-main');
  main.querySelectorAll('.eb-a').forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.id === q.r) btn.classList.add('is-right');
    else if (btn.dataset.id === chosen) btn.classList.add('is-wrong');
  });
  const [domain, id] = q.k.split('#');
  trackEvent('question_answered', {
    cert: state.slug, domain, mode: 'embed', question_id: `${state.slug}/${domain}#${id}`,
    difficulty: q.f, result: ok ? 'correct' : 'wrong', chosen, seconds: Math.round((Date.now() - shownAt) / 1000),
  });
  const last = state.i === state.set.length - 1;
  const verdict = ok ? state.T('right') : state.T('wrong', { letter: q.r.toUpperCase() });
  const after = document.getElementById('eb-after');
  after.innerHTML = `<p class="eb-verdict ${ok ? 'ok' : 'bad'}" role="status">${verdict}</p>
    <p class="eb-exp">${formatQuizText(q.e)}</p>
    <div class="eb-row"><button type="button" class="eb-btn" id="eb-next">${state.T(last ? 'seeScore' : 'next')}</button>
    <button type="button" class="eb-link eb-report" id="eb-report" aria-expanded="false">${state.T('report')}</button></div>
    <div id="eb-reasons"></div>`;
  bindEmbedReport(state, q);
  const next = document.getElementById('eb-next');
  next.addEventListener('click', () => {
    if (last) { renderEmbedScore(state); return; }
    state.i++;
    renderEmbedQuestion(state);
    main.querySelector('.eb-a')?.focus();
  });
  next.focus({ preventScroll: true });
  after.scrollIntoView({ block: 'nearest' });
}

// End of a set: the score, Try N more (the next questions of the shuffled pool) and a link to the
// full test on QuizBuffet (new tab). Sends embed_complete.
import { trackEvent } from '../analytics/trackEvent.js';
import { startEmbedSet } from './startEmbedSet.js';

const UTM = 'utm_source=embed&utm_medium=referral&utm_campaign=embed_widget';

export function renderEmbedScore(state) {
  const total = state.set.length;
  trackEvent('embed_complete', { cert: state.slug, score: state.right, total, site: state.site });
  document.getElementById('eb-step').textContent = '';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const main = document.getElementById('eb-main');
  main.innerHTML = `<p class="eb-score" role="status">${state.T('score', { count: state.right, total })}</p>
    <div class="eb-row"><a class="eb-btn" href="/${state.slug}/?${UTM}" target="_blank" rel="noopener">${esc(state.T('full', { name: state.name }))}</a>
    <button type="button" class="eb-link" id="eb-again">${state.T('again', { count: state.n })}</button></div>`;
  main.scrollTop = 0;
  document.getElementById('eb-again').addEventListener('click', () => {
    startEmbedSet(state);
    main.querySelector('.eb-a')?.focus();
  });
}

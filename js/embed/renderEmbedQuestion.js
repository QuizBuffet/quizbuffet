// Draws the current question of the set with its four answers; a tap grades it.
import { formatQuizText } from '../utils/formatQuizText.js';
import { gradeEmbedAnswer } from './gradeEmbedAnswer.js';

export function renderEmbedQuestion(state) {
  const q = state.set[state.i];
  const main = document.getElementById('eb-main');
  document.getElementById('eb-step').textContent = state.T('ofTotal', { n: state.i + 1, total: state.set.length });
  main.innerHTML = `<p class="eb-q">${formatQuizText(q.t)}</p>
    <div class="eb-ans">${q.a.map((text, i) => {
      const id = 'abcd'[i];
      return `<button type="button" class="eb-a" data-id="${id}"><b>${id.toUpperCase()}.</b><span>${formatQuizText(text)}</span></button>`;
    }).join('')}</div>
    <div id="eb-after"></div>`;
  main.scrollTop = 0;
  const shownAt = Date.now();
  main.querySelectorAll('.eb-a').forEach(btn => {
    btn.addEventListener('click', () => gradeEmbedAnswer(state, btn.dataset.id, shownAt));
  });
}

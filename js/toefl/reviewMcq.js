// Review of one multiple-choice question: the question, every option marked as your answer and
// the right answer, and each option's explanation under it.
import { esc } from './esc.js';

export function reviewMcq(q, chosen, correct = q.correct, explanations = q.explanations || {}) {
  const right = chosen === correct;
  const mark = right ? 'Correct' : chosen ? 'Incorrect' : 'Not answered';
  return `
    <div class="toefl-rv ${right ? 'toefl-rv-right' : 'toefl-rv-wrong'}">
      <p class="toefl-rv-q"><span class="toefl-rv-mark">${mark}</span> ${esc(q.text)}</p>
      <ul class="toefl-rv-opts">${q.options.map(o => `
        <li class="${o.id === correct ? 'is-key' : ''}${o.id === chosen && !right ? ' is-chosen' : ''}">
          <p class="toefl-rv-opt"><b>${esc(o.id.toUpperCase())}.</b> ${esc(o.text)}${o.id === correct ? ' <span class="toefl-tag toefl-tag-key">Right answer</span>' : ''}${o.id === chosen ? ' <span class="toefl-tag">Your answer</span>' : ''}</p>
          ${explanations[o.id] ? `<p class="toefl-rv-why">${esc(explanations[o.id])}</p>` : ''}
        </li>`).join('')}
      </ul>
    </div>`;
}

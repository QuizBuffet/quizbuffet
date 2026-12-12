// Multiple-choice questions as radio groups; each choice is saved as soon as it is made.
import { esc } from './esc.js';

export function renderMcqList(el, questions, st, save) {
  el.innerHTML = questions.map((q, n) => `
    <fieldset class="toefl-q">
      <legend>${questions.length > 1 ? `${n + 1}. ` : ''}${esc(q.text)}</legend>
      ${q.options.map(o => `
      <label class="toefl-opt">
        <input type="radio" name="${esc(q.id)}" value="${esc(o.id)}"${st.answers[q.id] === o.id ? ' checked' : ''}>
        <span><b>${esc(o.id.toUpperCase())}.</b> ${esc(o.text)}</span>
      </label>`).join('')}
    </fieldset>`).join('');
  el.addEventListener('change', e => {
    if (e.target.type === 'radio') { st.answers[e.target.name] = e.target.value; save(); }
  });
}

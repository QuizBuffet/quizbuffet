// Review of an email or discussion response: your text and word count, the model answer, why the
// model works, and a checklist to run on your own response. The site does not score writing.
import { esc } from './esc.js';
import { wordCount } from './wordCount.js';

export function reviewWriting(t, text) {
  const prompt = t.type === 'email'
    ? `${esc(t.scenario)}<ul class="toefl-points">${(t.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>`
    : `<b>${esc(t.professor.name)}:</b> ${esc(t.professor.text)}`;
  const n = wordCount(text);
  return `
    <div class="toefl-rv toefl-rv-self">
      <div class="toefl-rv-prompt">${prompt}</div>
      <p class="toefl-rv-label">Your response · ${n} word${n === 1 ? '' : 's'}</p>
      ${n ? `<div class="toefl-rv-text">${esc(text)}</div>` : '<p class="toefl-muted">You did not write a response.</p>'}
      <p class="toefl-rv-label">Model answer</p>
      <div class="toefl-rv-text toefl-rv-model">${esc(t.model)}</div>
      ${t.why ? `<p class="toefl-rv-label">Why this works</p><p class="toefl-rv-why">${esc(t.why)}</p>` : ''}
      ${(t.checklist || []).length ? `<p class="toefl-rv-label">Check your own response</p>
      <ul class="toefl-checklist">${t.checklist.map(c => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul>` : ''}
    </div>`;
}

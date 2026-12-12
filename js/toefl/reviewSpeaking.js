// Review of a speaking task: each sentence or question with a button to hear it again, your
// recording from this visit, and for interview questions the model answer, why it works, and tips.
import { esc } from './esc.js';
import { recordings } from './recordings.js';

export function reviewSpeaking(t) {
  const repeat = t.type === 'listen-repeat';
  const rec = id => recordings[id]
    ? `<p class="toefl-rv-label">Your recording</p><audio controls src="${recordings[id]}"></audio>`
    : '<p class="toefl-muted">No recording from this visit (the microphone was off, or the page was refreshed).</p>';
  return (repeat ? t.sentences : t.questions).map((it, n) => `
    <div class="toefl-rv toefl-rv-self">
      <p class="toefl-rv-q"><span class="toefl-rv-mark">${repeat ? 'Sentence' : 'Question'} ${n + 1}</span> ${esc(it.text)}
        <button type="button" class="toefl-link-btn" data-say="${esc(it.id)}">Hear it</button></p>
      ${rec(it.id)}
      ${it.model ? `<p class="toefl-rv-label">Model answer</p><div class="toefl-rv-text toefl-rv-model">${esc(it.model)}</div>` : ''}
      ${it.why ? `<p class="toefl-rv-label">Why this works</p><p class="toefl-rv-why">${esc(it.why)}</p>` : ''}
      ${(it.tips || []).length ? `<p class="toefl-rv-label">Tips</p><ul class="toefl-checklist">${it.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    </div>`).join('');
}

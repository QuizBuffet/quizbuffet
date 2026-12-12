// Results and review: right answers and percent for Reading, Listening, and Build a Sentence;
// writing and speaking marked self-checked; then every finished section's full review.
// No 1 to 6 band score: ETS has not published the conversion, so one would mislead.
import { SECTIONS, SECTION_NAMES } from './config.js';
import { reviewSection } from './reviewSection.js';
import { bindReplay } from './bindReplay.js';
import { renderMenu } from './renderMenu.js';

export function renderResults(ctx) {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const secs = ctx.state.sections;
  const done = SECTIONS.filter(s => secs[s] && secs[s].status === 'done');
  const pct = st => (st.total ? `${Math.round((st.correct / st.total) * 100)}%` : '');
  const row = (label, s, text) => {
    const cells = !done.includes(s) ? '<td colspan="2">Not taken</td>'
      : text ? `<td colspan="2">${text}</td>`
        : `<td>${secs[s].correct} of ${secs[s].total}</td><td>${pct(secs[s])}</td>`;
    return `<tr><th scope="row">${label}</th>${cells}</tr>`;
  };
  ctx.root.innerHTML = `
    <div class="toefl-panel">
      <h2 class="toefl-h">Results</h2>
      <table class="toefl-table">
        <tbody>
          ${row('Reading', 'reading')}
          ${row('Listening', 'listening')}
          ${row('Build a Sentence', 'writing')}
          ${row('Email and discussion', 'writing', 'Self-checked: compare with the model answers below')}
          ${row('Speaking', 'speaking', 'Self-checked: play your recordings next to the models below')}
        </tbody>
      </table>
      <p class="toefl-muted">There is no 1 to 6 band score here. ETS has not published how right answers convert to the band scale, so any number would be a guess. Use the percentages to see where to practice, and the review to see why.</p>
      ${done.length ? `<p class="toefl-actions"><label class="toefl-toggle"><input type="checkbox" class="toefl-only-missed"> Show only what I missed</label></p>
      <p class="toefl-jump">Jump to: ${done.map(s => `<a href="#review-${s}">${SECTION_NAMES[s]}</a>`).join(' · ')}</p>` : '<p>No section is finished yet.</p>'}
    </div>
    <div class="toefl-reviews">${done.map(s => `
      <section class="toefl-review" id="review-${s}">
        <h2 class="toefl-h">Review: ${SECTION_NAMES[s]}</h2>
        ${reviewSection(ctx, s)}
      </section>`).join('')}
    </div>
    <p class="toefl-actions"><button type="button" class="toefl-btn toefl-btn-main toefl-menu">Back to the test menu</button></p>`;
  const reviews = ctx.root.querySelector('.toefl-reviews');
  bindReplay(reviews, ctx);
  const only = ctx.root.querySelector('.toefl-only-missed');
  if (only) only.addEventListener('change', () => reviews.classList.toggle('toefl-only-wrong', only.checked));
  ctx.root.querySelector('.toefl-menu').addEventListener('click', () => { renderMenu(ctx); ctx.root.scrollIntoView({ block: 'start' }); });
  ctx.root.scrollIntoView({ block: 'start' });
}

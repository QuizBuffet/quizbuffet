// The test menu: the four sections with their size, time, and status; run the full test in
// order or open one section alone; see results; start over.
import { SECTIONS, SECTION_NAMES } from './config.js';
import { sectionCount } from './sectionCount.js';
import { startSection } from './startSection.js';
import { renderScreen } from './renderScreen.js';
import { renderResults } from './renderResults.js';

export function renderMenu(ctx) {
  const secs = ctx.state.sections;
  const status = s => !secs[s] ? 'Not started' : secs[s].status === 'active' ? 'In progress'
    : secs[s].total ? `Done · ${secs[s].correct} of ${secs[s].total}` : 'Done';
  const nextFull = SECTIONS.find(s => !secs[s] || secs[s].status !== 'done');
  const anyDone = SECTIONS.some(s => secs[s] && secs[s].status === 'done');
  const anyStarted = SECTIONS.some(s => secs[s]);
  ctx.root.innerHTML = `
    <div class="toefl-panel">
      <table class="toefl-table">
        <thead><tr><th scope="col">Section</th><th scope="col">Items</th><th scope="col">Time</th><th scope="col">Status</th><th scope="col"><span class="toefl-sr">Action</span></th></tr></thead>
        <tbody>${SECTIONS.map(s => `
          <tr><th scope="row">${SECTION_NAMES[s]}</th><td>${sectionCount(ctx.data[s])}</td><td>${ctx.data[s].minutes} min</td><td>${status(s)}</td>
          <td><button type="button" class="toefl-link-btn" data-open="${s}">${!secs[s] ? 'Start' : secs[s].status === 'active' ? 'Resume' : 'Redo'}</button></td></tr>`).join('')}
        </tbody>
      </table>
      <p class="toefl-actions">
        ${nextFull ? `<button type="button" class="toefl-btn toefl-btn-main toefl-full">${anyStarted ? 'Continue the full test' : 'Start the full test'}</button>` : ''}
        ${anyDone ? '<button type="button" class="toefl-btn toefl-results">Results and review</button>' : ''}
        ${anyStarted ? '<button type="button" class="toefl-link-btn toefl-reset">Start over</button>' : ''}
      </p>
      <p class="toefl-muted">The full test runs the sections in order. You can pause between sections, but the real test has no scheduled breaks. Progress and typed answers are saved in this browser, so a refresh does not lose them.</p>
    </div>`;
  const open = (s, mode) => {
    if (!secs[s] || secs[s].status !== 'active') return startSection(ctx, s, mode);
    if (mode === 'full') { ctx.state.mode = 'full'; ctx.save(); }
    renderScreen(ctx, s);
  };
  ctx.root.querySelector('.toefl-panel').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('toefl-full')) return open(nextFull, 'full');
    if (b.classList.contains('toefl-results')) return renderResults(ctx);
    if (b.classList.contains('toefl-reset')) {
      if (!confirm('Clear every answer and start the whole test again?')) return;
      ctx.state = { mode: null, sections: {} };
      ctx.save();
      return renderMenu(ctx);
    }
    const s = b.dataset.open;
    if (!s) return;
    if (secs[s] && secs[s].status === 'done' && !confirm(`Redo ${SECTION_NAMES[s]}? This clears your answers for that section.`)) return;
    open(s, 'single');
  });
}

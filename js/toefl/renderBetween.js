// Pause between sections of the full test. The next clock starts only when Start is tapped.
import { SECTION_NAMES } from './config.js';
import { sectionCount } from './sectionCount.js';
import { startSection } from './startSection.js';
import { renderResults } from './renderResults.js';
import { renderMenu } from './renderMenu.js';

export function renderBetween(ctx, done, next) {
  const d = ctx.data[next];
  const st = ctx.state.sections[done];
  ctx.root.innerHTML = `
    <div class="toefl-panel">
      <h2 class="toefl-h">${SECTION_NAMES[done]} is finished${st.timedOut ? ' (time ran out)' : ''}.</h2>
      <p>Next is ${SECTION_NAMES[next]}: ${sectionCount(d)} items in ${d.minutes} minutes. Take a short break if you need one (the real test has no scheduled breaks). The clock starts when you tap Start.</p>
      <p class="toefl-actions">
        <button type="button" class="toefl-btn toefl-btn-main toefl-start">Start ${SECTION_NAMES[next]}</button>
        <button type="button" class="toefl-btn toefl-results">Review ${SECTION_NAMES[done]} first</button>
        <button type="button" class="toefl-link-btn toefl-menu">Back to the test menu</button>
      </p>
    </div>`;
  ctx.root.querySelector('.toefl-start').addEventListener('click', () => startSection(ctx, next, 'full'));
  ctx.root.querySelector('.toefl-results').addEventListener('click', () => renderResults(ctx));
  ctx.root.querySelector('.toefl-menu').addEventListener('click', () => renderMenu(ctx));
}

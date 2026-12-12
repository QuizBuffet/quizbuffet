// Entry for /toefl/practice-test/: loads the four section files, then resumes an active section or
// shows the test menu.
import { SECTIONS } from './config.js';
import { loadSection } from './loadSection.js';
import { loadState } from './loadState.js';
import { saveState } from './saveState.js';
import { renderMenu } from './renderMenu.js';
import { renderScreen } from './renderScreen.js';

async function initToeflTest() {
  const root = document.getElementById('toefl-app');
  if (!root) return;
  root.innerHTML = '<p class="toefl-muted">Loading the practice test.</p>';
  const files = await Promise.all(SECTIONS.map(loadSection));
  if (files.some(f => !f || !Array.isArray(f.tasks))) {
    root.innerHTML = '<p class="toefl-note">The practice test could not load. Check your connection and refresh the page.</p>';
    return;
  }
  const ctx = { root, data: Object.fromEntries(SECTIONS.map((s, i) => [s, files[i]])), state: loadState() };
  ctx.save = () => saveState(ctx.state);
  const active = SECTIONS.find(s => ctx.state.sections[s] && ctx.state.sections[s].status === 'active');
  if (active) renderScreen(ctx, active);
  else renderMenu(ctx);
  // First real content is in #toefl-app now; mark JS as running (CLAUDE.md #seo-static rule).
  document.documentElement.classList.add('js');
}

initToeflTest();

// Entry for the static /daily/ page (scripts/build-daily.mjs): draws the test chips and the play
// area into #daily-app and opens "my" daily (dailyDefaultScope.js). The page's crawlable text
// stays in #seo-static either way; html.js is added after the first real write (CLAUDE.md rule).
import { renderDailyChips } from './renderDailyChips.js';
import { dailyDefaultScope } from './dailyDefaultScope.js';
import { openDaily } from './openDaily.js';
import { initKeyboard } from '../quiz/initKeyboard.js';

function initDailyPage() {
  const app = document.getElementById('daily-app');
  if (!app) return;
  app.innerHTML = `<div id="dl-chips"></div>
    <div id="dl-play" class="dbf-desk">
      <div id="quiz-meta" class="quiz-meta" role="status" aria-live="polite"></div>
      <div id="dbf"></div>
    </div>`;
  const scope = dailyDefaultScope();
  renderDailyChips(document.getElementById('dl-chips'), scope, next => openDaily(next, 'daily'));
  openDaily(scope, 'daily');
  initKeyboard();
  document.documentElement.classList.add('js');
}

initDailyPage();

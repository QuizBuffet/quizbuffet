// The numbers row under the home first screen (questions, tests, skills, $0). build-seo.mjs also
// rewrites the data-stat numbers in index.html, and renderHero.js refreshes them from counts.json.
import { t } from '../../i18n/t.js';

export function homeStatsHtml({ questions, tests, skills }) {
  const stat = (num, key, attr) => `<div class="hero-stat"><span class="hero-stat-num"${attr ? ` data-stat="${attr}"` : ''}>${num}</span><span class="hero-stat-label">${t(key)}</span></div>`;
  return `<div class="hero-stats" id="hero-stats">
            ${stat(questions, 'home.stat.questions', 'questions')}
            ${stat(tests, 'home.stat.tests', 'certs')}
            ${stat(skills, 'home.stat.skills', 'skills')}
            ${stat('$0', 'home.stat.free')}
          </div>`;
}

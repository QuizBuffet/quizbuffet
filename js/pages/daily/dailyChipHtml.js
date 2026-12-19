// One chip in the /daily/ row: a button that opens that daily here, or, for a test in another
// language, a link to its own daily page. Shows today's score once that daily is done.
import { getDailyRun } from '../../storage/getDailyRun.js';
import { dailyScore } from './dailyScore.js';
import { utcDay } from './utcDay.js';

export function dailyChipHtml(scope, label, current, lang = 'en') {
  const run = getDailyRun(scope, utcDay());
  const score = run?.done ? ` <span class="dl-chip-score">${dailyScore(run)}/${run.res.length}</span>` : '';
  if (lang !== 'en') return `<a class="dl-chip" href="/${scope}/mix/?mode=daily" lang="${lang}">${label}${score}</a>`;
  return `<button type="button" class="dl-chip" data-scope="${scope}" aria-pressed="${scope === current}">${label}${score}</button>`;
}

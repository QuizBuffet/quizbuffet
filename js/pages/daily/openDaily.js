// Opens one daily (scope 'mix' or a cert slug) in the quiz elements on the page (#quiz-meta,
// #question, #question-timer, #answers, #explanation): the SPA quiz shell on
// /<cert>/mix/?mode=daily (page 'quiz') or the play area of /daily/ (page 'daily'). Today's
// started run keeps its stored questions; otherwise today's set is drawn. Every question is
// loaded before the first screen, so the daily plays on if the connection drops.
import { certifications } from '../../data/certifications/index.js';
import { getDailyRun } from '../../storage/getDailyRun.js';
import { getDailySet } from './getDailySet.js';
import { loadDailyQuestions } from './loadDailyQuestions.js';
import { dailyName } from './dailyName.js';
import { showDaily } from './showDaily.js';
import { stopCountdown } from './stopCountdown.js';
import { dailyFrame } from './dailyFrame.js';
import { utcDay } from './utcDay.js';
import { t } from '../../i18n/t.js';

let token = 0;

export async function openDaily(scope, page) {
  const mine = ++token;
  const cert = scope === 'mix' ? null : certifications.find(c => c.slug === scope) || null;
  const name = dailyName(cert);
  const day = utcDay();
  stopCountdown();
  dailyFrame({ page }, false);
  document.getElementById('quiz-meta').textContent = name;
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';
  document.getElementById('question').innerHTML = `<p class="dl-line">${t('daily.loading')}</p>`;
  const run = getDailyRun(scope, day);
  const qs = run ? await loadDailyQuestions(run.keys, !cert) : await getDailySet(scope, day);
  if (mine !== token) return;
  if (!qs.length || (run && qs.length !== run.keys.length)) {
    document.getElementById('question').innerHTML = `<p class="dl-line">${t('daily.loadError')}</p>`;
    return;
  }
  // /daily/ opens an unfinished run paused (Continue), not straight into full-screen play.
  showDaily({ scope, cert, page, day, name, run, qs, practice: null, note: '', show: showDaily,
    paused: page === 'daily' && !!run && !run.done, reopen: () => openDaily(scope, page) });
}

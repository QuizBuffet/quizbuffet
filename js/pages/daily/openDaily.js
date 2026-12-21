// Opens one daily (scope 'mix' or a cert slug) in the play area on the page: #quiz-meta (the
// status line, moved into the frame's top bar) and #dbf (the sheet), in the SPA quiz shell on
// /<cert>/mix/?mode=daily (page 'quiz') or in /daily/'s #dl-play (page 'daily'). Today's
// started run keeps its stored questions; otherwise today's set is drawn. Every question is
// loaded before the first screen, so the daily plays on if the connection drops.
import { certifications } from '../../data/certifications/index.js';
import { getDailyRun } from '../../storage/getDailyRun.js';
import { getDailySet } from './getDailySet.js';
import { loadDailyQuestions } from './loadDailyQuestions.js';
import { dailyName } from './dailyName.js';
import { showDaily } from './showDaily.js';
import { dailyFrame } from './dailyFrame.js';
import { dbfCss } from './dbfCss.js';
import { utcDay } from './utcDay.js';
import { t } from '../../i18n/t.js';

let token = 0;

export async function openDaily(scope, page) {
  const mine = ++token;
  const cert = scope === 'mix' ? null : certifications.find(c => c.slug === scope) || null;
  const ctx = { scope, cert, page, day: utcDay(), name: dailyName(cert), qs: [], practice: null, note: '', show: showDaily };
  ctx.reopen = () => openDaily(scope, page);
  dbfCss();
  dailyFrame(ctx, page === 'quiz');
  const box = document.getElementById('dbf');
  document.getElementById('quiz-meta').textContent = '';
  box.innerHTML = `<p class="dbf-wait">${t('daily.loading')}</p>`;
  const run = getDailyRun(scope, ctx.day);
  const qs = run ? await loadDailyQuestions(run.keys, !cert) : await getDailySet(scope, ctx.day);
  if (mine !== token) return;
  if (!qs.length || (run && qs.length !== run.keys.length)) {
    box.innerHTML = `<p class="dbf-wait">${t('daily.loadError')}</p>`;
    return;
  }
  // /daily/ opens a run part-way (or a reload on its last answer) on the front page, not straight
  // into full-screen play.
  Object.assign(ctx, { run, qs, paused: page === 'daily' && !!run && (!run.done || run.pending) });
  showDaily(ctx);
}

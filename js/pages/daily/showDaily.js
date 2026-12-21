// Draws whichever page of the Daily Buffet a daily is on: the front page (before the run, a run
// paused on /daily/, or a finished day after the late edition's Front page button), a question,
// the answered question, or the late edition. On /<cert>/mix/?mode=daily every page plays in the
// full-screen frame; on /daily/ only the questions do (dailyFrame.js), so the test chips stay
// usable around the front page and the results. A finished practice replay hands back to the
// counted result with its score as a notice.
import { renderDailyFront } from './renderDailyFront.js';
import { renderDailyQuestion } from './renderDailyQuestion.js';
import { renderDailyAnswer } from './renderDailyAnswer.js';
import { renderDailyResult } from './renderDailyResult.js';
import { dailyFrame } from './dailyFrame.js';
import { dailyScore } from './dailyScore.js';
import { saveDaily } from './saveDaily.js';
import { dbfCss } from './dbfCss.js';
import { t } from '../../i18n/t.js';

export function showDaily(ctx) {
  dbfCss();
  const run = ctx.practice || ctx.run;
  // Leaving the last answer (Exit on /daily/) goes to the results, not back into the frame.
  if (run && ctx.paused && run.done && run.pending) { run.pending = false; saveDaily(ctx); }
  const front = !run || (ctx.paused && !run.done);
  dailyFrame(ctx, ctx.page === 'quiz' || (!front && (run.pending || !run.done)));
  if (front) return renderDailyFront(ctx, showDaily);
  ctx.paused = false;
  if (run.pending) return renderDailyAnswer(ctx, showDaily);
  if (!run.done) return renderDailyQuestion(ctx, showDaily);
  if (ctx.practice) {
    ctx.note = t('daily.practiceDone', { score: dailyScore(ctx.practice), total: ctx.practice.res.length });
    ctx.practice = null;
    ctx.front = false;
  }
  if (ctx.front) return renderDailyFront(ctx, showDaily);
  return renderDailyResult(ctx, showDaily);
}

// Draws whichever screen a daily is on: rules and Start, a question, the explanation after an
// answer (both full screen, dailyFrame.js), a paused run on /daily/, or the result. A finished practice replay hands back to the counted result.
import { renderDailyIntro } from './renderDailyIntro.js';
import { renderDailyQuestion } from './renderDailyQuestion.js';
import { renderDailyAnswer } from './renderDailyAnswer.js';
import { renderDailyResult } from './renderDailyResult.js';
import { renderDailyPaused } from './renderDailyPaused.js';
import { dailyFrame } from './dailyFrame.js';
import { dailyScore } from './dailyScore.js';
import { t } from '../../i18n/t.js';

export function showDaily(ctx) {
  const run = ctx.practice || ctx.run;
  if (!run) { dailyFrame(ctx, false); return renderDailyIntro(ctx, showDaily); }
  if (ctx.paused && !run.done) return renderDailyPaused(ctx, showDaily);
  ctx.paused = false;
  if (run.pending) return renderDailyAnswer(ctx, showDaily);
  if (!run.done) return renderDailyQuestion(ctx, showDaily);
  if (ctx.practice) {
    ctx.note = t('daily.practiceDone', { score: dailyScore(ctx.practice), total: ctx.practice.res.length });
    ctx.practice = null;
  }
  dailyFrame(ctx, false);
  return renderDailyResult(ctx, showDaily);
}

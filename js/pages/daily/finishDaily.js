// Once, when the last question of the counted run is answered: the score goes into the streak
// and history, daily_complete goes to GA4, and /daily/ is told so its test chips show the score.
import { recordDailyResult } from '../../storage/recordDailyResult.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { dailyScore } from './dailyScore.js';

export function finishDaily(ctx) {
  const score = dailyScore(ctx.run);
  recordDailyResult(ctx.scope, ctx.run.day, score, ctx.run.res.length);
  trackEvent('daily_complete', { cert: ctx.scope, score });
  document.dispatchEvent(new CustomEvent('qb-daily-done', { detail: { scope: ctx.scope } }));
}

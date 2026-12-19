// Ends a class run (last answer, or the time limit): unanswered questions count as missed, the
// minutes used and the result code are fixed once, and teacher_set_complete is sent once.
import { encodeResultCode } from './encodeResultCode.js';
import { saveClassRun } from './saveClassRun.js';
import { classScope } from './classScope.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function finishClass(ctx) {
  const run = ctx.run;
  if (run.done) return;
  const timedOut = run.res.length < ctx.qs.length;
  while (run.res.length < ctx.qs.length) { run.res.push(0); run.chosen.push(''); }
  if (timedOut) run.pending = false;
  const end = run.deadline ? Math.min(Date.now(), run.deadline) : Date.now();
  run.minutes = Math.max(1, Math.round((end - run.start) / 60000));
  run.code = encodeResultCode({ hash: ctx.hash, res: run.res, minutes: run.minutes, name: run.name });
  run.timedOut = timedOut;
  run.done = true;
  saveClassRun(ctx.id, run);
  trackEvent('teacher_set_complete', { cert: classScope(ctx), n: ctx.qs.length, score: run.res.filter(Boolean).length });
}

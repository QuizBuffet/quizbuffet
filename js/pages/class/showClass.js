// Draws whichever screen a class quiz is on: the intro (name and Start), a question, the
// explanation after an answer (unless the link shows answers only at the end), or the result.
import { renderClassIntro } from './renderClassIntro.js';
import { renderClassQuestion } from './renderClassQuestion.js';
import { renderClassAnswer } from './renderClassAnswer.js';
import { renderClassResult } from './renderClassResult.js';
import { finishClass } from './finishClass.js';
import { classClock } from './classClock.js';

export function showClass(ctx) {
  const run = ctx.run;
  if (run && !run.done && run.deadline && Date.now() >= run.deadline) finishClass(ctx);
  classClock(ctx);
  if (!run) return renderClassIntro(ctx);
  if (run.pending) return renderClassAnswer(ctx);
  if (run.done) return renderClassResult(ctx);
  return renderClassQuestion(ctx);
}

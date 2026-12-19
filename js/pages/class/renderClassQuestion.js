// One class quiz question. The answer is stored at once, so a reload never offers it again. A
// miss goes to the review pile like a Daily Challenge miss (storage/addToReview.js). When the
// link keeps answers for the end, no sound or colour gives the result away and the next
// question follows at once.
import { renderQuestion } from '../../components/question/renderQuestion.js';
import { addToReview } from '../../storage/addToReview.js';
import { playCorrect, playWrong } from '../../utils/playSound.js';
import { saveClassRun } from './saveClassRun.js';
import { finishClass } from './finishClass.js';
import { classStatus } from './classStatus.js';

export function renderClassQuestion(ctx) {
  const run = ctx.run;
  const q = ctx.qs[run.res.length];
  let done = false;
  document.getElementById('explanation').innerHTML = '';
  classStatus(ctx, run.res.length + 1);
  renderQuestion(q, chosen => {
    if (done) return;
    done = true;
    const right = chosen === q.correct;
    if (!ctx.spec.endOnly) { if (right) playCorrect(); else playWrong(); }
    if (!right) addToReview(q._storageKey, q.id);
    run.res.push(right ? 1 : 0);
    run.chosen.push(chosen);
    run.pending = !ctx.spec.endOnly;
    saveClassRun(ctx.id, run);
    if (run.res.length >= ctx.qs.length) finishClass(ctx);
    ctx.show();
  }, q._storageKey);
}

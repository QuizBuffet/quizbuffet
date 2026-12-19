// One daily question. The answer is stored at once (right or missed, and the choice), so a
// reload shows the same explanation and can never reroll the question. A counted miss goes to
// the review pile like a Sudden Death miss (storage/addToReview.js); practice runs add nothing.
import { renderQuestion } from '../../components/question/renderQuestion.js';
import { addToReview } from '../../storage/addToReview.js';
import { playCorrect, playWrong } from '../../utils/playSound.js';
import { dailyStatusHtml } from './dailyStatusHtml.js';
import { finishDaily } from './finishDaily.js';
import { saveDaily } from './saveDaily.js';
import { stopCountdown } from './stopCountdown.js';
import { dailyFrame } from './dailyFrame.js';

export function renderDailyQuestion(ctx, show) {
  const run = ctx.practice || ctx.run;
  const q = ctx.qs[run.res.length];
  let done = false;
  stopCountdown();
  document.getElementById('explanation').innerHTML = '';
  document.getElementById('quiz-meta').innerHTML = dailyStatusHtml(ctx, run.res.length + 1);
  renderQuestion(q, chosen => {
    if (done) return;
    done = true;
    const right = chosen === q.correct;
    if (right) playCorrect(); else playWrong();
    if (!right && !ctx.practice) addToReview(q._storageKey, q.id);
    run.res.push(right ? 1 : 0);
    run.chosen.push(chosen);
    run.pending = true;
    run.done = run.res.length >= ctx.qs.length;
    saveDaily(ctx);
    if (run.done && !ctx.practice) finishDaily(ctx);
    show(ctx);
  }, q._storageKey);
  dailyFrame(ctx, true);
}

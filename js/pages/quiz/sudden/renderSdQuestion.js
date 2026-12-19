// One Sudden Death question: picks it (or resumes the stored one), draws it with the lifeline
// buttons, runs the optional timer, and scores the answer. A right answer moves on by itself;
// a miss goes to the review pile, then to the heart-saved explanation or the game-over screen.
import { renderQuestion } from '../../../components/question/renderQuestion.js';
import { addToReview } from '../../../storage/addToReview.js';
import { playCorrect, playWrong } from '../../../utils/playSound.js';
import { SD } from '../../../data/suddenDeath.js';
import { pickQuestion } from './pickQuestion.js';
import { applyAnswer } from './applyAnswer.js';
import { saveRun } from './saveRun.js';
import { sdKey } from './sdKey.js';
import { sdStatusHtml } from './sdStatusHtml.js';
import { renderSdTools } from './renderSdTools.js';
import { startSdTimer, stopSdTimer } from './sdTimer.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { t } from '../../../i18n/t.js';

export function renderSdQuestion(ctx, note = '') {
  const { run } = ctx;
  if (!run.cur || !ctx.byKey[run.cur.k]) {
    const pick = pickQuestion(ctx.pool, run);
    run.cur = { k: sdKey(pick), removed: [], hint: false, deadline: run.timer ? Date.now() + SD.SECONDS * 1000 : 0 };
    run.seen.push(run.cur.k);
    saveRun(run);
  }
  const q = ctx.byKey[run.cur.k];
  const page = document.getElementById('question');
  let done = false;

  document.getElementById('quiz-meta').innerHTML = sdStatusHtml(ctx, note);
  document.getElementById('question-timer').textContent = '';
  renderQuestion(q, answer, q._storageKey);
  renderSdTools(ctx, q);

  function answer(chosen) {
    if (done || !page.isConnected) return;
    done = true;
    stopSdTimer();
    document.querySelectorAll('.answer-btn').forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.id === q.correct) btn.classList.add('correct');
      else if (btn.dataset.id === chosen) btn.classList.add('wrong');
    });
    const out = applyAnswer(run, q, chosen);
    if (out === 'saved' || out === 'over') {
      const { cert, domain } = splitStorageKey(q._storageKey);
      addToReview(`${cert}--${domain}`, q.id);
    }
    saveRun(run);
    if (out === 'right' || out === 'heart') {
      playCorrect();
      document.getElementById('explanation').innerHTML = '';
      const msg = out === 'heart' ? t('sd.heartEarned') : t('sd.right');
      document.getElementById('quiz-meta').innerHTML = sdStatusHtml(ctx, msg);
      setTimeout(() => { if (page.isConnected) ctx.next(out === 'heart' ? t('sd.heartEarned') : ''); }, SD.ADVANCE_MS);
      return;
    }
    playWrong();
    ctx.next();
  }

  if (run.cur.deadline) startSdTimer(run.cur.deadline, () => answer(''));
}

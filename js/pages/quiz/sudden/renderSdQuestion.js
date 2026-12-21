// One Sudden Death question: picks it (or resumes the stored one), draws the scoreboard (status
// row on phones, the question card and tiles, lifelines, the side column on wide screens), runs
// the optional timer ring, and scores the answer. A right answer is marked and moves on by
// itself; a miss goes to the review pile and the per-domain miss count, then to the heart-saved
// screen or the run-over screen.
import { addToReview } from '../../../storage/addToReview.js';
import { toggleFlag } from '../../../storage/toggleFlag.js';
import { countSuddenStat } from '../../../storage/countSuddenStat.js';
import { playCorrect, playWrong } from '../../../utils/playSound.js';
import { SD } from '../../../data/suddenDeath.js';
import { pickQuestion } from './pickQuestion.js';
import { applyAnswer } from './applyAnswer.js';
import { saveRun } from './saveRun.js';
import { sdKey } from './sdKey.js';
import { setSdbBar } from './setSdbBar.js';
import { sdbHeartsHtml } from './sdbHeartsHtml.js';
import { sdbSquaresHtml } from './sdbSquaresHtml.js';
import { sdbSideHtml } from './sdbSideHtml.js';
import { sdbQuestionHtml } from './sdbQuestionHtml.js';
import { sdbMarkTiles } from './sdbMarkTiles.js';
import { renderSdTools } from './renderSdTools.js';
import { startSdTimer, stopSdTimer } from './sdTimer.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { t } from '../../../i18n/t.js';

export function renderSdQuestion(ctx, moment = '') {
  const { run } = ctx;
  if (!run.cur || !ctx.byKey[run.cur.k]) {
    const pick = pickQuestion(ctx.pool, run);
    run.cur = { k: sdKey(pick), removed: [], hint: false, deadline: run.timer ? Date.now() + SD.SECONDS * 1000 : 0 };
    run.seen.push(run.cur.k);
    saveRun(run);
  }
  const q = ctx.byKey[run.cur.k];
  let done = false;

  setSdbBar(ctx, moment);
  ctx.root.innerHTML = `<div class="sdb-play">
    <div class="sdb-prow"><span class="sdb-lab">${t('sd.heartsLab')}</span>${sdbHeartsHtml(run.hearts, moment)}${sdbSquaresHtml(run.log, 15)}</div>
    <div class="sdb-main">${sdbQuestionHtml(ctx, q)}<div class="sdb-life" id="sdb-life"></div></div>
    ${sdbSideHtml(run)}
  </div>`;
  const page = ctx.root.firstElementChild;
  renderSdTools(ctx, q);
  ctx.root.querySelectorAll('.sdb-tile:not(:disabled)').forEach(b => b.addEventListener('click', () => answer(b.dataset.id)));
  document.getElementById('sdb-flag').addEventListener('click', e => {
    const on = toggleFlag(q._storageKey, q.id);
    const b = e.currentTarget;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', t(on ? 'quiz.unflagAria' : 'quiz.flagAria'));
  });

  function answer(chosen) {
    if (done || !page.isConnected) return;
    done = true;
    stopSdTimer();
    sdbMarkTiles(q, chosen);
    const out = applyAnswer(run, q, chosen);
    if (out === 'saved' || out === 'over') {
      const { cert, domain } = splitStorageKey(q._storageKey);
      addToReview(`${cert}--${domain}`, q.id);
      countSuddenStat(run.scope, domain);
    }
    saveRun(run);
    if (out === 'right' || out === 'heart') {
      playCorrect();
      const gain = out === 'heart';
      ctx.say(t(gain ? 'sd.heartEarned' : 'sd.right'));
      setSdbBar(ctx, gain ? 'gain' : 'right');
      setTimeout(() => { if (page.isConnected) ctx.next(gain ? 'gain' : ''); }, SD.ADVANCE_MS);
      return;
    }
    playWrong();
    ctx.next('broke');
  }

  if (run.cur.deadline) startSdTimer(run.cur.deadline, () => answer(''));
}

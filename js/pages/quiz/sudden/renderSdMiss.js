// A miss that a heart took: the chip, the streak still alive with the hearts left, the headline,
// the missed question with every choice marked and the explanations (learn from it), then Keep
// going continues the run. Survives a reload via run.pending. No "Why?" link or Ask a friend here.
import { saveRun } from './saveRun.js';
import { setSdbBar } from './setSdbBar.js';
import { sdbHeartsHtml } from './sdbHeartsHtml.js';
import { sdbEndCardHtml } from './sdbEndCardHtml.js';
import { ARROW_R } from './sdbIcons.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function renderSdMiss(ctx, moment = '') {
  const { run } = ctx;
  const q = ctx.byKey[run.pending.k];
  if (!q) { run.pending = null; saveRun(run); ctx.next(); return; }
  const chosen = run.pending.chosen;
  const head = `${chosen ? '' : `${t('sd.timeUp')} `}${t('sd.savedHead')}`;
  setSdbBar(ctx, moment);
  ctx.say(`${chosen ? '' : `${t('sd.timeUp')} `}${t('sd.heartSaved')}`);
  ctx.root.innerHTML = `<div class="sdb-page sdb-end sdb-miss">
    <div class="sdb-l">
      <p class="sdb-chip sdb-chip-gold">${t('sd.savedChip')}</p>
      <div class="sdb-big"><p class="sdb-big-n">${fmtNum(run.streak)}</p><p class="sdb-big-l">${t('sd.inRowAlive')}</p></div>
      <div class="sdb-stats4"><div class="sdb-stat"><h2 class="sdb-lab">${t('sd.heartsLab')}</h2><p class="sdb-stat-h">${sdbHeartsHtml(run.hearts, moment)}<span>${t('sd.heartsLeft', { count: run.hearts })}</span></p></div></div>
    </div>
    <div class="sdb-r">
      <h1 class="sdb-band">${head}</h1>
      ${sdbEndCardHtml(q, chosen, t('sd.missedQ'), ctx.domainName)}
      <div class="sdb-acts"><button type="button" class="sdb-cta" id="next-btn">${t('sd.keepGoing')}${ARROW_R}</button></div>
    </div>
  </div>`;
  document.getElementById('next-btn').addEventListener('click', () => {
    run.pending = null;
    saveRun(run);
    ctx.next();
  });
}

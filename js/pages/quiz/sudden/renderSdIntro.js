// Before a run: the chip, the title, the rules as three facts (hearts, lifelines, your scores),
// this test's record card, then Start the run, the timer switch (remembered in qb_sd_timer) and a
// way back to plain practice. Wide screens put the record card beside the copy; phones stack it
// under the title and pin Start at the bottom.
import { SD } from '../../../data/suddenDeath.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { saveRun } from './saveRun.js';
import { setSdbBar } from './setSdbBar.js';
import { sdbHeartsHtml } from './sdbHeartsHtml.js';
import { sdbRecordHtml } from './sdbRecordHtml.js';
import { ARROW_R, CLOCK } from './sdbIcons.js';
import { t } from '../../../i18n/t.js';

const timerLabel = on => `${CLOCK}<span>${t(on ? 'sd.timerOn' : 'sd.timerOff', { count: SD.SECONDS })}</span>`;

export function renderSdIntro(ctx) {
  const { run } = ctx;
  const { cert, domain } = splitStorageKey(run.scope);
  const mode = t('mode.suddenDeath');
  const cut = mode.indexOf(' ');
  const h1 = cut > 0 ? `<i>${mode.slice(0, cut)}</i>${mode.slice(cut)}` : mode;
  const life = SD.LIFELINES.map(id => t(`sd.${id}`)).join(' · ');
  const fact = (label, value, note) => `<div class="sdb-fact"><h2 class="sdb-lab">${label}</h2><p class="sdb-fact-v">${value}</p><p class="sdb-fact-n">${note}</p></div>`;
  setSdbBar(ctx);
  ctx.root.innerHTML = `<div class="sdb-page sdb-intro">
    <div class="sdb-l">
      <div class="sdb-head">
        <p class="sdb-chip">${t('sd.chip')}</p>
        <h1 class="sdb-h">${h1}</h1>
        <p class="sdb-lead">${t('sd.rule1')}</p>
      </div>
      <div class="sdb-facts">
        ${fact(t('sd.heartsLab'), `${sdbHeartsHtml(0)}<span>${t('sd.factHeartsVal', { every: SD.HEART_EVERY, max: SD.HEART_MAX })}</span>`, t('sd.factHeartsNote'))}
        ${fact(t('sd.lifelines'), life, t('sd.factLifeNote'))}
        ${fact(t('sd.factScores'), t('sd.factScoresVal'), t('sd.factScoresNote'))}
      </div>
      <div class="sdb-acts">
        <button type="button" class="sdb-cta" id="next-btn">${t('sd.startRun')}${ARROW_R}</button>
        <button type="button" class="sdb-pillbtn sdb-timer" id="sdb-timer">${timerLabel(run.timer)}</button>
        <a class="sdb-alt" href="${modeLaunchUrl('practice', cert, domain === '__mix__' ? null : domain)}">${t('sd.practice')}</a>
      </div>
    </div>
    <div class="sdb-r">${sdbRecordHtml(ctx)}</div>
  </div>`;

  const timer = document.getElementById('sdb-timer');
  timer.addEventListener('click', () => {
    run.timer = !run.timer;
    try { localStorage.setItem('qb_sd_timer', run.timer ? '1' : '0'); } catch (_) {}
    saveRun(run);
    timer.innerHTML = timerLabel(run.timer);
    ctx.say(t(run.timer ? 'sd.timerOn' : 'sd.timerOff', { count: SD.SECONDS }));
  });
  document.getElementById('next-btn').addEventListener('click', () => {
    run.status = 'play';
    saveRun(run);
    ctx.next();
  });
}

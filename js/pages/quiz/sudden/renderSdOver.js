// Run over: the chip, the streak (big), the honest tally (misses saved by hearts, lifelines used)
// beside the records kept apart (best clean, best with help), a new-record line, the headline
// for the streak's band, the question that ended the run with every choice marked and its
// explanations, then Run it back, Back to the course and Share on WhatsApp.
import { finishRun } from './finishRun.js';
import { newRun } from './newRun.js';
import { saveRun } from './saveRun.js';
import { setSdbBar } from './setSdbBar.js';
import { sdbBandKey } from './sdbBandKey.js';
import { sdbEndCardHtml } from './sdbEndCardHtml.js';
import { ARROW_R, ARROW_L } from './sdbIcons.js';
import { getSuddenBest } from '../../../storage/getSuddenBest.js';
import { renderWhatsappShare } from '../../../components/share/renderWhatsappShare.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function renderSdOver(ctx) {
  const { run } = ctx;
  const { clean, newRecord } = finishRun(run);
  const best = getSuddenBest(run.scope);
  const vars = { count: run.streak, n: fmtNum(run.streak), name: ctx.name };
  const stat = (k, v) => `<div class="sdb-stat"><h2 class="sdb-lab">${k}</h2><p class="sdb-stat-n">${fmtNum(v)}</p></div>`;
  const q = ctx.byKey[run.end?.k];
  setSdbBar(ctx);
  ctx.say(t('sd.score', vars));
  ctx.root.innerHTML = `<div class="sdb-page sdb-end sdb-over">
    <div class="sdb-l">
      <p class="sdb-chip">${t('sd.overChip')}</p>
      <div class="sdb-big"><p class="sdb-big-n">${fmtNum(run.streak)}</p><p class="sdb-big-l">${t('sd.inRow')}</p></div>
      <div class="sdb-stats4">${stat(t('sd.statSaved'), run.saved)}${stat(t('sd.statUsed'), run.used)}${stat(t('sd.statClean'), best.clean)}${stat(t('sd.statHelp'), best.help)}</div>
      ${newRecord ? `<p class="sdb-newrec">${t(clean ? 'sd.newClean' : 'sd.newHelp')}</p>` : ''}
    </div>
    <div class="sdb-r">
      <h1 class="sdb-band">${t(sdbBandKey(run.streak))}</h1>
      ${q ? sdbEndCardHtml(q, run.end.chosen, t('sd.endedBy'), ctx.domainName) : ''}
      <div class="sdb-acts">
        <button type="button" class="sdb-cta" id="sd-again">${t('sd.runBack')}${ARROW_R}</button>
        <a class="sdb-pillbtn sdb-back" href="${ctx.backLink}">${ARROW_L}<span>${t('sd.backCourse')}</span></a>
        <div class="sdb-share" id="sdb-share"></div>
      </div>
    </div>
  </div>`;

  const { cert, domain } = splitStorageKey(run.scope);
  const link = `https://quizbuffet.com${modeLaunchUrl('sudden-death', cert, domain === '__mix__' ? null : domain)}&utm_source=whatsapp&utm_medium=social&utm_campaign=sudden_death`;
  renderWhatsappShare(document.getElementById('sdb-share'), 'sudden_death', cert, domain, null, t('sd.shareText', { ...vars, url: link }));

  document.getElementById('sd-again').addEventListener('click', () => {
    ctx.run = newRun(run.scope, run.timer, 'play');
    saveRun(ctx.run);
    ctx.next();
  });
}

// The scoreboard's live numbers in the top bar while a run is on: the streak (big, gold) with
// "in a row" and the record, the hearts, and the difficulty tier the streak has reached. Phones
// keep only the streak (hearts move to a row under the bar). Empty on the rules and run-over
// screens. moment: 'right' pops the streak, 'gain' a new heart, 'broke' a heart breaking.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { sdbHeartsHtml } from './sdbHeartsHtml.js';
import { sdbTier, SDB_TIERS } from './sdbTier.js';
import { sdbBest } from './sdbBest.js';

export function setSdbBar(ctx, moment = '') {
  const { run } = ctx;
  if (!run || run.status !== 'play') { ctx.stats.innerHTML = ''; return; }
  const best = sdbBest(run.scope).top;
  const pop = moment === 'right' || moment === 'gain' ? ' sdb-pop' : '';
  const tier = SDB_TIERS[sdbTier(run.streak)];
  ctx.stats.innerHTML = `<span class="sdb-st"><b class="sdb-st-n${pop}">${fmtNum(run.streak)}</b><span class="sdb-st-l"><span>${t('sd.inRow')}</span>${best ? `<span class="sdb-st-rec">${t('sd.recordShort', { n: fmtNum(best) })}</span>` : ''}</span></span>
    <span class="sdb-st-h"><span class="sdb-lab">${t('sd.heartsLab')}</span>${sdbHeartsHtml(run.hearts, moment)}</span>
    <span class="sdb-st-t"><span class="sdb-tierpill">${t(`difficulty.${tier}`)}</span></span>`;
}

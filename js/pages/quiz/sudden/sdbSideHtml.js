// The wide-screen side column during a run: Run so far (squares and how far the next heart is),
// Difficulty (the four tiers, the one the streak has reached marked, and the real thresholds from
// SD.TIER_AT) and the Record on this test.
import { SD } from '../../../data/suddenDeath.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { sdbSquaresHtml } from './sdbSquaresHtml.js';
import { sdbTier, SDB_TIERS } from './sdbTier.js';
import { sdbBest } from './sdbBest.js';
import { sdbNextHeart } from './sdbNextHeart.js';

export function sdbSideHtml(run) {
  const tier = sdbTier(run.streak);
  const chips = SDB_TIERS.map((id, i) => `<li class="sdb-tchip${i === tier ? ' is-on' : ''}"${i === tier ? ' aria-current="true"' : ''}>${t(`difficulty.${id}`)}</li>`).join('');
  const [a, b, c] = SD.TIER_AT.map(n => fmtNum(n));
  const best = sdbBest(run.scope).top;
  return `<aside class="sdb-side">
    <section class="sdb-glass"><h2 class="sdb-lab">${t('sd.runSoFar')}</h2>${sdbSquaresHtml(run.log, 15)}<p class="sdb-cap">${sdbNextHeart(run)}</p></section>
    <section class="sdb-glass"><h2 class="sdb-lab">${t('sd.difficulty')}</h2><ul class="sdb-tchips">${chips}</ul><p class="sdb-cap">${t('sd.tierNote', { a, b, c })}</p></section>
    <section class="sdb-glass sdb-srec"><h2 class="sdb-lab">${t('sd.record')}</h2>${best ? `<p class="sdb-srec-n">${fmtNum(best)}</p><p class="sdb-cap">${t('sd.recordNote')}</p>` : `<p class="sdb-cap">${t('sd.noRecord')}</p>`}</section>
  </aside>`;
}

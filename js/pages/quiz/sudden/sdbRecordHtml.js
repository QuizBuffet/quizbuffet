// The rules screen's record card: the best streak on this test (clean or with help, the larger)
// with the clean best under it, then only rows backed by stored data: runs played and the
// most-missed domain (qb_sudden_stats, counted from 2026-12-21 on; the domain row only on a
// cert-wide run), plus where hard questions start (SD.TIER_AT). No record yet says so in words.
import { SD } from '../../../data/suddenDeath.js';
import { getSuddenStats } from '../../../storage/getSuddenStats.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { sdbBest } from './sdbBest.js';

export function sdbRecordHtml(ctx) {
  const scope = ctx.run.scope;
  const best = sdbBest(scope);
  const stats = getSuddenStats(scope);
  const row = (k, v) => `<div class="sdb-row"><dt>${k}</dt><dd>${v}</dd></div>`;
  const rows = [];
  if (stats.runs) rows.push(row(t('sd.runsPlayed'), fmtNum(stats.runs)));
  rows.push(row(t('sd.hardFrom'), t('sd.streakN', { n: fmtNum(SD.TIER_AT[2]) })));
  if (scope.endsWith('--__mix__')) {
    const top = Object.entries(stats.miss).sort((a, b) => b[1] - a[1])[0];
    const dom = top && ctx.cert.domains.find(d => d.slug === top[0]);
    if (dom) rows.push(row(t('sd.mostMissed'), dom.name));
  }
  const main = best.top
    ? `<p class="sdb-rec-n">${fmtNum(best.top)}</p><p class="sdb-rec-s">${t('sd.recordSub', { clean: fmtNum(best.clean) })}</p>`
    : `<p class="sdb-rec-s">${t('sd.noRecord')}</p>`;
  return `<section class="sdb-glass sdb-rec"><h2 class="sdb-lab">${t('sd.recordTitle')}</h2><div class="sdb-rec-main">${main}</div><dl class="sdb-rows">${rows.join('')}</dl></section>`;
}

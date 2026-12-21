// The Streak report panel, from the real qb_daily data: the live streak (0 once a whole UTC day
// passed without a finished daily), then one true line: finished today (come back tomorrow for
// one more), a streak waiting on today, or no streak yet; and the best so far.
import { getDailyStats } from '../../storage/getDailyStats.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function dbfStreakHtml(ctx) {
  const s = getDailyStats(ctx.scope, ctx.day);
  const done = s.last === ctx.day;
  const line = done ? t('daily.streakKeep', { n: fmtNum(s.streak + 1) })
    : s.streak ? t('daily.finishFor', { n: fmtNum(s.streak + 1) }) : t('daily.streakStart');
  const best = s.best ? t('daily.bestLine', { best: fmtNum(s.best) }) : t('daily.bestNone');
  return `<section class="dbf-panel dbf-streak"><h3 class="dbf-pt">${t('daily.streakBox')}</h3>
    <p class="dbf-bigrow"><b class="dbf-big">${fmtNum(s.streak)}</b><span class="dbf-unit">${t('daily.inRow', { count: s.streak })}</span></p>
    <p class="dbf-small">${line} <span class="dbf-best">${best}</span></p></section>`;
}

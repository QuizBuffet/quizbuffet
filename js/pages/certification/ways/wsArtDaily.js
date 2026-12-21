// Daily Challenge tile art: a dot per question of today's set (DAILY.SIZE). From today's real run
// on this test (qb_daily_run): a right answer is a full dot, a miss a ring, the rest faded. The
// big line is the real streak ("Day N", only from 1) or "Today's 10" without one.
import { DAILY } from '../../../data/daily.js';
import { getDailyStats } from '../../../storage/getDailyStats.js';
import { getDailyRun } from '../../../storage/getDailyRun.js';
import { utcDay } from '../../daily/utcDay.js';
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';

export function wsArtDaily(cert) {
  const day = utcDay();
  const streak = getDailyStats(cert.slug, day).streak;
  const res = getDailyRun(cert.slug, day)?.res || [];
  const dots = Array.from({ length: DAILY.SIZE }, (_, i) => `<i class="${res[i] === 1 ? 'r' : res[i] === 0 ? 'm' : ''}"></i>`).join('');
  const big = streak >= 1 ? t('cert.waysDay', { n: fmtNum(streak) }) : t('cert.waysToday', { n: fmtNum(DAILY.SIZE) });
  const sub = [streak >= 1 ? t('cert.waysStreak') : '', res.length ? t('cert.waysDone', { done: fmtNum(res.length), total: fmtNum(DAILY.SIZE) }) : ''].filter(Boolean).join(' · ');
  return `<span class="ws-art ws-art-daily" aria-hidden="true"><span class="ws-dots">${dots}</span>
    <span class="ws-daily-big"><b>${big}</b>${sub ? `<small>${sub}</small>` : ''}</span></span>`;
}

// The Daily Challenge card in the cert hero: today's set for this test (/<slug>/mix/?mode=daily),
// its real size (DAILY.SIZE), the live streak from qb_daily, and minutes from the cert's pace.
import { DAILY } from '../../data/daily.js';
import { getDailyStats } from '../../storage/getDailyStats.js';
import { utcDay } from '../daily/utcDay.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const STAR = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';

export function dailyCardHtml(cert) {
  const streak = getDailyStats(cert.slug, utcDay()).streak;
  const mins = cert.pace ? Math.max(1, Math.round((DAILY.SIZE * cert.pace) / 60)) : 0;
  const line = t('cert.dailyStreak', { count: streak, n: fmtNum(streak) }) + (mins ? ` · ${t('cert.dailyMinutes', { count: mins, n: fmtNum(mins) })}` : '');
  return `<a class="cp-daily" href="${modeLaunchUrl('daily', cert.slug)}" data-mode="daily">
      <span class="cp-daily-ico">${STAR}</span>
      <span class="cp-daily-txt"><span class="cp-daily-kick">${t('mode.daily')}</span>
        <span class="cp-daily-title">${t('cert.dailyTitle', { count: DAILY.SIZE, n: fmtNum(DAILY.SIZE) })}</span>
        <span class="cp-daily-line">${line}</span></span>
      <span class="cp-daily-go" aria-hidden="true">→</span>
    </a>`;
}

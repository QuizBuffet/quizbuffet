// Result screen card: the day streak ("Day 5 saved") and how many more days the next streak
// badge takes, or a plain line when every streak badge is passed.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { typStreak } from './typStreak.js';

export function doneStreakHtml(store, today) {
  const n = typStreak(store, today).n;
  const next = TYPING.BADGES.filter(b => b.kind === 'streak' && b.n > n).sort((a, b) => a.n - b.n)[0];
  const note = next ? t('typ.ccStreakNext', { count: next.n - n, name: t(`typ.badge.${next.id}`) }) : t('typ.ccStreakAll');
  return `<div class="typ-cc typ-cc-streak">
      <p class="typ-cc-k">${t('typ.streakTitle')}</p>
      <p class="typ-cc-big typ-cc-serif">${t('typ.ccStreakDay', { n: fmtNum(n) })}</p>
      <p class="typ-cc-note">${note}</p>
    </div>`;
}

// Home card 1: the day streak, the week dots and what today needs.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { typStreak } from './typStreak.js';
import { weekHtml } from './weekHtml.js';

export function streakCardHtml(store, today) {
  const s = typStreak(store, today);
  const note = s.today ? t('typ.streakKept') : s.n ? t('typ.streakMake', { n: fmtNum(s.n + 1) }) : t('typ.streakStart');
  return `<section class="typ-hc typ-hc-streak" aria-labelledby="typ-hc-streak">
      <h3 class="typ-hc-k" id="typ-hc-streak">${t('typ.streakTitle')}</h3>
      <p class="typ-hc-big"><span class="typ-hc-n">${fmtNum(s.n)}</span> ${t('typ.streakDays', { count: s.n })}</p>
      ${weekHtml(store, today)}
      <p class="typ-hc-note">${note}</p>
    </section>`;
}

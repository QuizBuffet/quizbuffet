// The study streak block of the home "Pick up where you left off" card: a flame and "5 days in
// a row" with today's state, a milestone line with a WhatsApp share at 7, 30 and 100 days, kind
// wording and a "Start a new streak" link when a streak has ended, and the note that it lives on
// this device. '' when there is nothing to show.
import { t } from '../../i18n/t.js';
import { FLAME_SVG } from './flameSvg.js';

const SHARE_URL = 'https://quizbuffet.com/?utm_source=streak&utm_medium=whatsapp&utm_campaign=study_streak';

export function streakHtml(s) {
  if (!s || (!s.alive && !s.ended)) return '';
  const note = `<p class="hc-note">${t('streak.note')}</p>`;
  if (!s.alive) {
    return `<div class="hc-streak hc-ended"><p class="hc-line">${FLAME_SVG}<span>${t('streak.ended', { count: s.ended })}</span></p>
      <p class="hc-line2"><a class="hc-link" href="/daily/">${t('streak.restart')}</a></p>${note}</div>`;
  }
  const today = s.done ? t('streak.done') : s.rest ? t('streak.restToday') : t('streak.todo');
  const share = s.milestone ? `<p class="hc-line2"><span>${t('streak.milestone', { count: s.milestone })}</span>
      <a class="hc-link" data-hc-share href="https://wa.me/?text=${encodeURIComponent(t('streak.shareText', { count: s.n, url: SHARE_URL }))}" target="_blank" rel="noopener">${t('share.whatsapp')}</a></p>` : '';
  return `<div class="hc-streak"><p class="hc-line">${FLAME_SVG}<strong>${t('streak.days', { count: s.n })}</strong><span class="hc-today">${today}</span></p>${share}${note}</div>`;
}

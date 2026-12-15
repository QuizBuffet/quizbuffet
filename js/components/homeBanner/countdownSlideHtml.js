// Inner markup of the New Year countdown slide of the home banner. The numbers, the kicker and
// the year are filled in by tickNewYear (js/components/newYear/).
import { t } from '../../i18n/t.js';

export function countdownSlideHtml() {
  const now = new Date();
  const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const unit = key =>
    `<span class="ny-unit"><span class="ny-num" data-ny="${key}">00</span><span class="ny-lbl">${t(`home.banner.ny.${key}`)}</span></span>`;
  const sep = '<span class="ny-sep" aria-hidden="true">:</span>';
  return `
            <span class="hb-art xmas-lights ny-lights" aria-hidden="true">${'<i></i>'.repeat(22)}</span>
            <span class="hb-kicker ny-kicker" data-ny="kicker">${t('home.banner.ny.kicker')}</span>
            <strong class="hb-title ny-title">${t('home.banner.ny.title')}</strong>
            <span class="ny-clock" data-ny="clock">${unit('d')}${sep}${unit('h')}${sep}${unit('m')}${sep}${unit('s')}</span>
            <span class="hb-sub ny-note" data-ny="note">${t('home.banner.ny.note', { year })}</span>`;
}

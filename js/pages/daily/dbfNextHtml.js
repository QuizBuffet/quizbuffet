// The Next edition panel: the countdown to 00:00 UTC (filled and ticked by renderCountdown.js,
// aria-hidden so screen readers are not told every second) and when the next set goes to press.
import { t } from '../../i18n/t.js';

export function dbfNextHtml() {
  return `<section class="dbf-panel dbf-next"><h3 class="dbf-pt">${t('daily.nextBox')}</h3>
    <p class="dbf-clock" data-clock="time" aria-hidden="true"></p><p class="dbf-small dbf-c">${t('daily.press')}</p></section>`;
}

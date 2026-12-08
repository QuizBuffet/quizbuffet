// A string of Christmas lights hanging under the nav during the holiday season.
import { inHolidaySeason } from './inHolidaySeason.js';

export function navLightsHtml() {
  if (!inHolidaySeason()) return '';
  return `<div class="xmas-lights nav-lights" aria-hidden="true">${'<i></i>'.repeat(64)}</div>`;
}

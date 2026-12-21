// The run's hearts as drawn icons (full, or an outline) with their count in words for screen
// readers. moment: 'gain' pops the newest heart in, 'broke' shows the one a miss cost breaking.
import { SD } from '../../../data/suddenDeath.js';
import { t } from '../../../i18n/t.js';
import { heartSvg } from './sdbIcons.js';

export function sdbHeartsHtml(hearts, moment = '') {
  const icons = Array.from({ length: SD.HEART_MAX }, (_, i) => {
    if (i < hearts) return heartSvg(`sdb-heart is-full${moment === 'gain' && i === hearts - 1 ? ' is-new' : ''}`);
    return heartSvg(`sdb-heart${moment === 'broke' && i === hearts ? ' is-broken' : ''}`);
  }).join('');
  return `<span class="sdb-hearts">${icons}<span class="sdb-sr">${t('sd.hearts', { count: hearts, max: SD.HEART_MAX })}</span></span>`;
}

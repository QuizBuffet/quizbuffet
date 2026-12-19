// One topic tile of the progress map: a link to that topic's page, its state in words (colour is
// never the only cue) and its numbers.
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { pmEsc } from './pmEsc.js';

export function pmTileHtml(cert, x) {
  const num = x.n ? t('pm.tileNum', { pct: fmtPct(x.pct), count: x.n }) : t('pm.tileNone');
  return `<li><a class="pm-tile pm-${x.state}" href="/${cert.slug}/${x.d.slug}/">
    <span class="pm-name">${pmEsc(x.d.name)}</span>
    <span class="pm-state">${t(`pm.state.${x.state}`)}</span>
    <span class="pm-num">${num}</span></a></li>`;
}

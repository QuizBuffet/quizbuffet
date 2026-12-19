// The whole progress map block for one test: ready meter, then the topic tiles and a legend.
// head is the block's title HTML (the cert page's "Practice readiness" heading, or the test name
// on /progress/).
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { PM } from '../../data/progressMap.js';
import { pmMeterHtml } from './pmMeterHtml.js';
import { pmTileHtml } from './pmTileHtml.js';

export function progressMapHtml(cert, m, head) {
  return `<section class="pm" data-pm-cert="${cert.slug}">
    ${head}
    ${pmMeterHtml(cert, m)}
    <p class="pm-map-h">${t('pm.green', { count: m.green, total: m.topics.length })}</p>
    <ul class="pm-tiles">${m.topics.map(x => pmTileHtml(cert, x)).join('')}</ul>
    <p class="pm-legend">${t('pm.legend', { strong: fmtPct(PM.STRONG), shaky: fmtPct(PM.SHAKY), min: PM.MIN })}</p>
  </section>`;
}

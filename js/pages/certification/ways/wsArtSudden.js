// Sudden Death tile art: the royal-blue scoreboard with its checkered strip and the three hearts.
// The big gold number is the visitor's real best run on this test (qb_sudden_best, mixed scope,
// clean or with help); with no run yet there is no number.
import { sdbBest } from '../../quiz/sudden/sdbBest.js';
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';

const HEART = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 3 5 6.6 5c2.1 0 3.6 1.2 5.4 3.2C13.8 6.2 15.3 5 17.4 5 21 5 23 8.6 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>';

export function wsArtSudden(cert) {
  const best = sdbBest(`${cert.slug}--__mix__`).top;
  const num = best > 0 ? `<span class="ws-sd-num"><b>${fmtNum(best)}</b><small>${t('cert.waysBestRow')}</small></span>` : '';
  return `<span class="ws-art ws-art-sd" aria-hidden="true"><span class="ws-hearts"><i class="on">${HEART}</i><i class="on">${HEART}</i><i>${HEART}</i></span>${num}</span>`;
}

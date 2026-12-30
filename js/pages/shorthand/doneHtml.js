// The end of a round (full screen): right of total, for a lesson whether it is passed (and the
// next lesson to open) or how many it needs, the forms missed with their names, and the buttons.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { strokeSvg } from './strokeSvg.js';
import { itemName } from './itemName.js';
import { itemInfo } from './itemInfo.js';

export function doneHtml(r) {
  const title = r.unit ? t(`sh.unit.${r.unit}`) : t(`sh.mode.${r.mode}`);
  let msg = '';
  if (r.unit) msg = r.passed ? t(r.next ? 'sh.passedMsg' : 'sh.allPassed') : t('sh.retryMsg', { need: r.need });
  const missed = r.missed.length ? `
        <h3 class="sh-missed-h">${esc(t('sh.missedTitle'))}</h3>
        <ul class="sh-missed">${r.missed.map(id => `<li>${strokeSvg(id)}<span${itemInfo(id).type === 'brief' ? ' lang="en"' : ''}>${esc(itemName(id))}</span></li>`).join('')}</ul>` : '';
  const main = r.unit && r.passed && r.next
    ? `<button type="button" class="mm-btn mm-btn-gold" data-act="learn" data-unit="${r.next}">${esc(t('sh.nextLesson'))}</button><button type="button" class="mm-btn" data-act="again">${esc(t('sh.again'))}</button>`
    : `<button type="button" class="mm-btn mm-btn-gold" data-act="again">${esc(t('sh.again'))}</button>`;
  return `
      <div class="mm-card-wrap sh-done">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(title)}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('sh.ofTotal', { total: r.total }))}</span></p>
          ${msg ? `<p class="mm-flag">${esc(msg)}</p>` : ''}
        </div>
        ${missed}
        <div class="sh-foot">${main}<button type="button" class="mm-btn" data-act="home">${esc(t('sh.home'))}</button></div>
      </div>`;
}

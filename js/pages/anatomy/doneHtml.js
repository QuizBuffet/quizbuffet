// The round's result: the score, the best on this drawing, every part right or missed, and the
// ways on (Play again, the next drawing, all drawings).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { partName } from './partName.js';

export function doneHtml(r) {
  const list = r.log.map(([id, ok]) => `<li class="${ok ? 'an-ok' : 'an-no'}"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(partName(id))} <span class="an-lt">${esc(t(ok ? 'an.gotIt' : 'an.missed'))}</span></li>`).join('');
  return `<div class="an-done">
      <p class="mm-kick">${esc(t(r.mode === 'find' ? 'an.modeFind' : 'an.modeName'))} <span>${esc(t(`an.plate.${r.plate}`))}</span></p>
      <h2 class="an-dh">${esc(t('an.doneTitle'))}</h2>
      <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('an.of', { total: r.total }))}</span></p>
      ${r.newBest ? `<p class="mm-flag">${esc(t('an.newBest'))}</p>` : ''}
      <p class="mm-card-best">${esc(t('an.best', { right: r.best, total: r.total }))}</p>
      <div class="mm-row">
        <button type="button" class="mm-btn mm-btn-gold" id="an-again" data-act="again">${esc(t('an.again'))}</button>
        <button type="button" class="mm-btn" data-plate="${r.next}">${esc(t('an.nextPlate', { plate: t(`an.plate.${r.next}`) }))}</button>
        <button type="button" class="mm-link" data-act="home">${esc(t('an.home'))}</button>
      </div>
      <h3 class="an-rh">${esc(t('an.review'))}</h3>
      <ul class="an-review">${list}</ul>
    </div>`;
}

// The three raised counters of a challenge round: Score, Right (Time in the 1-minute challenge,
// #mm-clock, which the ticker updates) and Combo, drawn as MM.COMBO_AT dots that fill one by one,
// then the badge lights up gold with the multiplier (x2, x3, x4 and up). The combo has its own words for screen readers.
import { bigHtml } from './bigHtml.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { comboX } from './comboX.js';

export function gameTilesHtml(run) {
  const x = comboX(run.combo);
  // the dots count toward the next step of the multiplier; the badge shows the multiplier now (x2 dim before)
  const lit = run.combo % MM.COMBO_AT;
  const dots = Array.from({ length: MM.COMBO_AT }, (_, i) => `<span class="${i < lit ? 'mg-on' : ''}"></span>`).join('');
  const sr = x > 1 ? t('mm.g.comboSrHot', { count: run.combo, n: fmtNum(run.combo), x }) : t('mm.g.comboSr', { count: run.combo, n: fmtNum(run.combo) });
  const mid = run.endless
    ? `<div class="mg-tile"><span class="mg-lab">${esc(t('mm.right'))}</span>${bigHtml(run.right)}</div>`
    : `<div class="mg-tile mg-time"><span class="mg-lab">${esc(t('mm.time'))}</span><b id="mm-clock">${Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000))}</b></div>`;
  return `<div class="mg-tiles">
          <div class="mg-tile"><span class="mg-lab">${esc(t('mm.score'))}</span>${bigHtml(run.score, 'mm-score')}</div>
          ${mid}
          <div class="mg-tile mg-combo${x > 1 ? ' mg-hot' : ''}"><span class="mg-lab">${esc(t('mm.combo'))}</span><span class="mm-sr">${esc(sr)}</span><span class="mg-dots" aria-hidden="true">${dots}<i>x${x > 1 ? x : 2}</i></span></div>
        </div>`;
}

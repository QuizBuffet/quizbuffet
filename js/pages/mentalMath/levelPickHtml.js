// The level row under Start on the home view (owner 2026-12-30: players can start over and pick
// the difficulty they fall back to). One button per level of the endless round; the saved
// round's level is marked. A pick starts a new round at that level (bindMm, act "lv").
import { t } from '../../i18n/t.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';

export function levelPickHtml(s) {
  const off = s.ready ? '' : ' disabled';
  const cur = s.play ? s.play.lv : 0;
  const btns = MM.POINTS.map((_, i) => {
    const n = i + 1;
    return `<button type="button" class="mm-lvbtn" data-act="lv" data-lv="${n}" aria-pressed="${n === cur}"${off}>${esc(t('mm.lvBtn', { n }))}</button>`;
  }).join('');
  return `<div class="mm-lvpick" role="group" aria-labelledby="mm-lvh">
          <p class="mm-lab" id="mm-lvh">${esc(t(s.play ? 'mm.lvOver' : 'mm.lvPick'))}</p>
          <div class="mm-lvrow">${btns}</div>
          <p class="mm-sub">${esc(t('mm.lvNote'))}</p>
        </div>`;
}

// The level keys under Start on the home view (owner 2026-12-30: players can start over and pick
// the difficulty they fall back to): six chunky raised keys, "Level" over the number. The saved
// round's level is marked (aria-pressed; before the script runs, the CSS marks it from the
// head script's mm-play-lv<n> class, and the build writes both headings). A pick starts a new round at that level (bindMm, act "lv").
import { t } from '../../i18n/t.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';

export function levelPickHtml(s) {
  const off = s.ready ? '' : ' disabled';
  const cur = s.play ? s.play.lv : s.lastLv || 0;
  const keys = MM.POINTS.map((_, i) => {
    const n = i + 1;
    // a level below the highest ever reached is struck out, and stays struck after dropping back (owner 2026-12-30)
    const done = n < (s.hl || 0);
    return `<button type="button" class="mh-lv${done ? ' mh-lv-done' : ''}" data-act="lv" data-lv="${n}" aria-pressed="${n === cur}" aria-label="${esc(t(done ? 'mm.h.lvDone' : 'mm.lvBtn', { n }))}"${off}><span>${esc(t('mm.h.level'))}</span> <b>${n}</b></button>`;
  }).join('') + (cur > MM.POINTS.length ? `<button type="button" class="mh-lv mh-lv-cur" data-act="play" aria-pressed="true" aria-label="${esc(t('mm.h.lvNow', { n: cur }))}"${off}><span>${esc(t('mm.h.level'))}</span> <b>${cur}</b></button>` : '');
  return `<div class="mh-lvpick" role="group" aria-labelledby="mm-lvh">
          <p class="mh-lvh" id="mm-lvh">${s.pre ? `<span class="mh-if-new">${esc(t('mm.lvPick'))}</span><span class="mh-if-play">${esc(t('mm.lvOver'))}</span>` : esc(t(s.play ? 'mm.lvOver' : 'mm.lvPick'))}</p>
          <div class="mh-lvrow">${keys}</div>
          <p class="mh-sub">${esc(t('mm.lvNote'))}</p>
        </div>`;
}

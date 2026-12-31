// The level keys under Start on the home view (owner 2026-12-30: players can go back to any
// level they reached): six chunky raised keys, "Level" over the number. The saved
// round's level is marked (aria-pressed; before the script runs, the CSS marks it from the
// head script's mm-play-lv<n> class, and the build writes both headings). A pick starts a new round at that level (bindMm, act "lv").
import { t } from '../../i18n/t.js';
import { BONUS } from '../../data/mentalMathLadder.js';
import { MM } from '../../data/mentalMath.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';
import { levelOldHtml } from './levelOldHtml.js';

export function levelPickHtml(s) {
  const off = s.ready ? '' : ' disabled';
  const cur = s.play ? s.play.lv : s.lastLv || 0;
  // six big keys, always: levels 1 to 6 for a new player, then the six most recent levels; every
  // older level sits in the one-line row above them (levelOldHtml), so the page never grows
  const last = Math.max(MM.POINTS.length, s.hl || 0);
  const first = last - MM.POINTS.length + 1;
  const keys = Array.from({ length: MM.POINTS.length }, (_, i) => {
    const n = first + i;
    // a level below the highest ever reached is struck out, and stays struck after dropping back (owner 2026-12-30)
    const done = n < (s.hl || 0), lock = n > Math.max(1, s.hl || 0); // no skipping (owner's review 2026-12-30): a level opens when it is reached
    return `<button type="button" class="mh-lv${done ? ' mh-lv-done' : lock ? ' mh-lv-lock' : ''}" data-act="lv" data-lv="${n}" aria-pressed="${n === cur}" aria-label="${esc(t(done ? 'mm.h.lvDone' : lock ? 'mm.h.lvLock' : 'mm.lvBtn', { n }))}"${off || (lock ? ' disabled' : '')}><span>${esc(t('mm.h.level'))}</span> <b>${fmtNum(n)}</b></button>`;
  }).join('');
  // the build leaves an empty row that the head script shows for a player past level 6 (mm-lvmany),
  // so the real row takes its place without moving anything
  const old = s.pre ? '<div class="mh-lvold mh-lvold-pre" aria-hidden="true"></div>' : levelOldHtml(first - 1, s);
  return `<div class="mh-lvpick" role="group" aria-labelledby="mm-lvh">
          <p class="mh-lvh" id="mm-lvh">${s.pre ? `<span class="mh-if-new">${esc(t('mm.lvPick'))}</span><span class="mh-if-play">${esc(t('mm.lvOver'))}</span>` : esc(t(s.play ? 'mm.lvOver' : 'mm.lvPick'))}</p>
          ${old}
          <div class="mh-lvrow">${keys}</div>
          <p class="mh-sub">${esc(t('mm.lvNote'))}</p>
          <p class="mh-sub" id="mm-bonush">${esc(t('mm.bonus'))}</p>
          <div class="mh-bonus" role="group" aria-labelledby="mm-bonush">${BONUS.map(b => `<button type="button" data-act="play" data-bonus="${b}"${off}>${esc(t(`mm.lvn.${b}`))}</button>`).join('')}</div>
        </div>`;
}

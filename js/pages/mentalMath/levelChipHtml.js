// One chip of the older-levels row: a level (starts a new round there, act "lv"; struck when it is
// below the highest level reached) or a range of levels (act "lvgrp", opens its levels under the
// row). size is 'm' for the nearest levels and 's' for older ones and ranges.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';

export function levelChipHtml(part, s, size, open) {
  const off = s.ready ? '' : ' disabled';
  if (part.a === part.b) {
    const n = part.a;
    const done = n < (s.hl || 0);
    const cur = s.play ? s.play.lv : s.lastLv || 0;
    return `<button type="button" class="mh-lvc mh-lvc-${size}${done ? ' mh-lvc-done' : ''}" data-act="lv" data-lv="${n}" aria-pressed="${n === cur}" aria-label="${esc(t(done ? 'mm.h.lvDone' : 'mm.lvBtn', { n: fmtNum(n) }))}"${off}>${fmtNum(n)}</button>`;
  }
  const on = !!open && open.a >= part.a && open.b <= part.b;
  // the range that holds the level of the saved round is marked, so the player can find it
  const lv = s.play ? s.play.lv : s.lastLv || 0;
  const has = lv >= part.a && lv <= part.b;
  return `<button type="button" class="mh-lvc mh-lvc-s mh-lvc-grp${has ? ' mh-lvc-has' : ''}" data-act="lvgrp" data-from="${part.a}" data-to="${part.b}" aria-expanded="${on}" aria-label="${esc(t('mm.h.lvGroup', { a: fmtNum(part.a), b: fmtNum(part.b) }))}"${off}>${fmtNum(part.a)}-${fmtNum(part.b)}</button>`;
}

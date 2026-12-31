// The older-levels row above the six big level keys (owner 2026-12-30: older levels get smaller,
// then group, and the page never grows): one line that scrolls sideways, highest level first. The
// nearest MM_NEAR levels are medium chips, the next ones small, and everything older is cut into
// parts by levelParts (single levels while few, then ranges). An open range shows its own parts
// in one more line under the row (s.lvOpen = { a, b }, set by bindMm, act "lvgrp").
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';
import { levelParts } from './levelParts.js';
import { levelChipHtml } from './levelChipHtml.js';

const NEAR = 3;  // medium chips
const SMALL = 3; // small single chips after them, before the grouping starts

export function levelOldHtml(top, s) {
  if (top < 1) return '';
  const chips = [];
  let n = top;
  for (let k = 0; k < NEAR && n >= 1; k += 1, n -= 1) chips.push(levelChipHtml({ a: n, b: n }, s, 'm'));
  for (let k = 0; k < SMALL && n >= 1; k += 1, n -= 1) chips.push(levelChipHtml({ a: n, b: n }, s, 's'));
  for (const part of levelParts(1, n)) chips.push(levelChipHtml(part, s, 's', s.lvOpen));
  const o = s.lvOpen && s.lvOpen.b <= n ? s.lvOpen : null;
  const open = o ? `<div class="mh-lvopen" id="mm-lvopen">
            <p class="mh-sub">${esc(t('mm.h.lvGroup', { a: fmtNum(o.a), b: fmtNum(o.b) }))}</p>
            <div class="mh-lvold">${levelParts(o.a, o.b).map(part => levelChipHtml(part, s, 's')).join('')}</div>
          </div>` : '';
  return `<div class="mh-lvold" role="group" aria-label="${esc(t('mm.h.lvOld'))}">${chips.join('')}</div>${open}`;
}

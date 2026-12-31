// The top bar of a challenge round and its round-over screen (owner build notes 2026-12-30): a
// round X that leaves (data-act home), the title, and a gold "Level N" pill with a star.
import { soundBtnHtml } from './soundBtnHtml.js';
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';
import { starSvg } from './starSvg.js';

export function gameBarHtml(lv) {
  return `<div class="mg-bar">
          <button type="button" class="mg-x" data-act="home" aria-label="${esc(t('mm.quit'))}"><span aria-hidden="true">&#10005;</span></button>
          <p class="mg-title">${esc(t('mm.h1'))}</p>
          ${soundBtnHtml()}
          <span class="mg-pill">${starSvg}<span>${esc(t('mm.lvBtn', { n: lv }))}</span></span>
        </div>`;
}

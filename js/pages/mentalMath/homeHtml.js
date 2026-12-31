// The mental math home view (owner redesign 2026-12-30, "Mental math home" boards; also drawn by
// the build with an empty store, buttons disabled, so the script's first draw moves nothing): the
// player card (beside the title on wide screens, see the "Mental math home redesign" CSS), one
// huge Start (endless play, or Continue for a saved round) over the six level keys, "Three more
// ways to play" (1-minute challenge, Daily 10, Learn it), the badges and the storage note.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';
import { playerCardHtml } from './playerCardHtml.js';
import { levelPickHtml } from './levelPickHtml.js';
import { waysHtml } from './waysHtml.js';
import { badgesHtml } from './badgesHtml.js';

const pair = (cls, title, sub) => `<span class="mh-pair${cls}"><span class="mh-got">${esc(title)}</span><span class="mh-gos">${sub}</span></span>`;

// Start, or Continue for a saved round. The build (s.pre) writes both: the page head script
// (PLAY_HEAD_JS in build-mental-math.mjs) marks a saved round on <html> before the first paint,
// and the CSS then shows Continue, with the score and level from custom properties, so a reload
// never flashes Start (owner 2026-12-30).
function goLabel(s) {
  if (s.pre) {
    const sub = esc(t('mm.contSub', { score: '\u0001', lv: '\u0002' })).replace('\u0001', '<span class="mh-ph-score"></span>').replace('\u0002', '<span class="mh-ph-lv"></span>');
    const at = esc(t('mm.startAt', { lv: '\u0002' })).replace('\u0002', '<span class="mh-ph-lv"></span>');
    return pair(' mh-if-new', t('mm.start'), esc(t('mm.startSub'))) + pair(' mh-if-play', t('mm.cont'), sub) + pair(' mh-if-last', t('mm.start'), at);
  }
  if (s.play) return pair('', t('mm.cont'), esc(t('mm.contSub', { score: fmtNum(s.play.score), lv: s.play.lv })));
  return pair('', t('mm.start'), esc(s.lastLv > 1 ? t('mm.startAt', { lv: s.lastLv }) : t('mm.startSub')));
}

export function homeHtml(s) {
  const off = s.ready ? '' : ' disabled';
  return `
      ${playerCardHtml(s)}
      <div class="mh-start">
        <button type="button" class="mh-go" data-act="play"${off}>${goLabel(s)}</button>
        ${levelPickHtml(s)}
      </div>
      ${waysHtml(s, off)}
      ${badgesHtml(s.bd || {})}
      <p class="mh-note">${esc(t('mm.saved'))}</p>`;
}

// The Listen "terrace session" screen: static lemons, then the card. Left: the awning stripe,
// ON AIR and domain chips with "Now reading · <part>", the scrolling transcript (the note line
// with the tip or a voice warning on top), and the foot with the question's progress bar and
// the status line. Right (docked at the bottom on phones): "Terrace session", "<test>, read
// aloud", the question count and minutes estimate, the controls (listenControlsHtml.js), and
// today's counts. The settings sheet is listenSheetHtml.js.
import { listenControlsHtml } from './listenControlsHtml.js';
import { listenDecoHtml } from './listenDecoHtml.js';
import { t } from '../../i18n/t.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stat = (id, key) => `<div class="lsn-stat"><span class="lsn-stat-k">${t(key)}</span><span class="lsn-stat-v" id="${id}">0</span></div>`;

export function listenViewHtml(test) {
  return `<div class="lsn">
    ${[1, 2, 3, 4].map(listenDecoHtml).join('')}
    <section class="lsn-card" aria-label="${esc(t('listen.readAloud', { name: test }))}">
      <div class="lsn-awn" aria-hidden="true"></div>
      <div class="lsn-head">
        <span class="lsn-air" id="lsn-air">${t('listen.offAir')}</span>
        <span class="lsn-dom" id="lsn-dom" hidden></span>
        <span class="lsn-part"><span class="lsn-part-l" id="lsn-part-l"></span><span class="lsn-part-s" id="lsn-part-s"></span></span>
      </div>
      <div class="lsn-script" id="lsn-script">
        <p class="lsn-note" id="lsn-note">${t('listen.tip')}</p>
        <div id="lsn-rows"><p class="lsn-loading">${t('listen.loading')}</p></div>
      </div>
      <div class="lsn-dockbg" aria-hidden="true"></div>
      <div class="lsn-foot">
        <div class="lsn-bar" id="lsn-bar" role="progressbar" aria-label="${t('listen.progress')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="lsn-bar-fill"></span></div>
        <p class="lsn-status" id="lsn-status"></p>
      </div>
      <aside class="lsn-side">
        ${listenDecoHtml(5)}
        <div class="lsn-side-head">
          <p class="lsn-kicker">${t('listen.session')}</p>
          <h2 class="lsn-title">${esc(t('listen.readAloud', { name: test }))}</h2>
          <p class="lsn-countline" id="lsn-countline"></p>
        </div>
        ${listenControlsHtml()}
        <div class="lsn-stats" role="group" aria-label="${t('listen.statsLabel')}">
          ${stat('lsn-st-n', 'listen.statToday')}${stat('lsn-st-k', 'listen.statKnew')}${stat('lsn-st-f', 'listen.statFlagged')}
        </div>
        <p class="lsn-side-note">${t('listen.noScores')}</p>
      </aside>
    </section>
  </div>`;
}

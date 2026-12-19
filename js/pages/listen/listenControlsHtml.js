// The Listen control bar, kept under the game screen body so it never scrolls away:
// previous, play or pause, next, and Didn't know.
import { LISTEN_ICONS } from './listenIcons.js';
import { t } from '../../i18n/t.js';

export function listenControlsHtml() {
  return `<div class="lsn-ctrl" role="group" aria-label="${t('listen.controls')}">
      <button type="button" class="lsn-btn lsn-prev" id="lsn-prev" aria-label="${t('listen.prev')}">${LISTEN_ICONS.prev}</button>
      <button type="button" class="lsn-btn lsn-play" id="lsn-play" aria-label="${t('listen.play')}">${LISTEN_ICONS.play}</button>
      <button type="button" class="lsn-btn lsn-next" id="lsn-next" aria-label="${t('listen.next')}">${LISTEN_ICONS.next}</button>
      <button type="button" class="lsn-btn lsn-dk" id="lsn-dk" aria-pressed="false">${t('listen.dontKnow')}</button>
    </div>`;
}

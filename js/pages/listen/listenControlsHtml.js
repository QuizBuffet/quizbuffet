// The Listen controls: previous, the big play or pause, next, then Knew it and Didn't know.
import { LISTEN_ICONS } from './listenIcons.js';
import { t } from '../../i18n/t.js';

export function listenControlsHtml() {
  return `<div class="lsn-ctrl" role="group" aria-label="${t('listen.controls')}">
      <button type="button" class="lsn-btn lsn-skip" id="lsn-prev" aria-label="${t('listen.prev')}">${LISTEN_ICONS.prev}</button>
      <button type="button" class="lsn-btn lsn-play" id="lsn-play" aria-label="${t('listen.play')}">${LISTEN_ICONS.play}</button>
      <button type="button" class="lsn-btn lsn-skip" id="lsn-next" aria-label="${t('listen.next')}">${LISTEN_ICONS.next}</button>
    </div>
    <div class="lsn-acts">
      <button type="button" class="lsn-act" id="lsn-knew" aria-pressed="false">${t('listen.knewIt')}</button>
      <button type="button" class="lsn-act" id="lsn-dk" aria-pressed="false">${t('listen.dontKnow')}</button>
    </div>`;
}

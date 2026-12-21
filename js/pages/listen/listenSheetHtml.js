// The Listen settings sheet: a modal dialog, on the right on wide screens and from the bottom on
// phones (listenCss.js), with the heading, Close, the awning stripe, the settings body
// (renderListenSettings.js) and the note on what Listen writes.
import { LISTEN_ICONS } from './listenIcons.js';
import { t } from '../../i18n/t.js';

export function listenSheetHtml() {
  return `<dialog class="lsn-sheet" id="lsn-sheet" aria-labelledby="lsn-sheet-h">
    <div class="lsn-sheet-in">
      <div class="lsn-sheet-top"><h2 id="lsn-sheet-h">${t('listen.settings')}</h2>
        <button type="button" class="lsn-close" id="lsn-close">${LISTEN_ICONS.close}<span>${t('listen.close')}</span></button></div>
      <div class="lsn-awn lsn-awn-s" aria-hidden="true"></div>
      <div id="lsn-set-body"></div>
      <p class="lsn-sheet-note">${t('listen.sheetNote')}</p>
    </div>
  </dialog>`;
}

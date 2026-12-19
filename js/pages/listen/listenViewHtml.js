// The Listen screen: a note line (tips, missing voice), the transcript, and the settings
// (in the game screen body). The control bar is listenControlsHtml.js.
import { t } from '../../i18n/t.js';

export function listenViewHtml() {
  return `<div class="lsn">
      <p class="lsn-note" id="lsn-note">${t('listen.tip')}</p>
      <div class="lsn-script" id="lsn-script"><p class="lsn-loading">${t('listen.loading')}</p></div>
      <details class="lsn-set" id="lsn-set"><summary>${t('listen.settings')}</summary><div id="lsn-set-body"></div></details>
    </div>`;
}


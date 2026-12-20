// The sheet the Install app pill opens on iPhone and iPad (Safari has no install prompt): what
// installing gives, the Share then Add to Home Screen step, Not now (30 days) and Got it.
import { t } from '../../i18n/t.js';

const SHARE = '<svg class="qs-inst-share" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l4 4-1.4 1.4L13 5.8V15h-2V5.8L9.4 7.4 8 6zM5 10h3v2H6v8h12v-8h-2v-2h3a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V11a1 1 0 011-1z"/></svg>';

export function installSheetHtml() {
  return `
    <p class="qs-inst-title" id="qs-inst-title">${t('install.title')}</p>
    <p>${t('install.lead')}</p>
    <p class="qs-inst-step">${SHARE}<span>${t('offline.installIos')}</span></p>
    <div class="qs-inst-row">
      <button type="button" class="qs-inst-not">${t('install.notNow')}</button>
      <button type="button" class="qs-inst-ok">${t('install.gotIt')}</button>
    </div>`;
}

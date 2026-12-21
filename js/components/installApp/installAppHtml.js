// The Install app chip at the right end inside the search pill: a download icon and a short
// label ("Get app"); the full "Install app" name is its accessible label. No close button: Not now
// in the sheet, or the browser prompt's own cancel, hides it for 30 days.
import { t } from '../../i18n/t.js';

const ICON = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 3h2v9.2l3.6-3.6L18 10l-6 6-6-6 1.4-1.4 3.6 3.6V3zM5 18h14v2H5z"/></svg>';

export function installAppHtml() {
  return `<button type="button" class="qs-inst-go" aria-label="${t('install.button')}">${ICON}<span class="qs-inst-label">${t('install.chip')}</span></button>`;
}

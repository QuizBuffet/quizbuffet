// The Install app pill in the bottom search bar: the main button (phone icon, label shown from
// 600px wide, icon only below) and its close button (from 600px wide) that hides it for 30 days.
import { t } from '../../i18n/t.js';

const ICON = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zm0 2v16h10V4H7zm4 13h2v2h-2v-2zm0-11h2v5.2l1.6-1.6 1.4 1.4-4 4-4-4 1.4-1.4 1.6 1.6V6z"/></svg>';
const X = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z"/></svg>';

export function installAppHtml() {
  return `
    <button type="button" class="qs-inst-go" aria-label="${t('install.button')}">${ICON}<span class="qs-inst-label">${t('install.button')}</span></button>
    <button type="button" class="qs-inst-x" aria-label="${t('install.hide')}" title="${t('install.hide')}">${X}</button>`;
}


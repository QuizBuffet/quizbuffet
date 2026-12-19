// One line after a course is saved so it opens like an app: an Add to home screen button where
// the browser offers install (installPrompt.js), the Share tip on iPhone and iPad, else nothing.
// Nothing either when the site already runs installed.
import { installPrompt } from './installPrompt.js';
import { t } from '../i18n/t.js';

export function installHintHtml() {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return '';
  if (installPrompt()) return `<button type="button" class="qb-off-btn" data-off="install">${t('offline.install')}</button>`;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return ios ? `<span class="qb-off-note">${t('offline.installIos')}</span>` : '';
}

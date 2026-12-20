// Keeps both light/dark controls in step with the page: the moon/sun button beside the gear
// (aria-pressed = dark mode on; the icon itself follows <html data-theme> in CSS) and the
// Light/Dark row in the settings panel.
import { getTheme } from '../../utils/applyTheme.js';
import { t } from '../../i18n/t.js';

export function syncThemeControls() {
  const dark = getTheme() === 'dark';
  const btn = document.getElementById('theme-btn');
  if (btn) btn.setAttribute('aria-pressed', String(dark));
  const row = document.getElementById('theme-toggle');
  if (row) row.textContent = dark ? t('nav.themeLight') : t('nav.themeDark');
}

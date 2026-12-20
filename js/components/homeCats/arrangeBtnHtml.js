import { t } from '../../i18n/t.js';

// The "Arrange sections" button, drawn in the "Available now" heading on every list render; it
// keeps the open state of the panel, which lives outside the list (#hcat-bar).
export function arrangeBtnHtml() {
  const panel = document.getElementById('hcat-panel');
  const open = !!panel && !panel.hidden;
  return `<button type="button" class="hcat-arrange" aria-expanded="${open}" aria-controls="hcat-panel">${t('homeCats.arrange')}</button>`;
}

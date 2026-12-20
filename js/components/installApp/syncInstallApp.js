// Shows, keeps room for, or hides the Install app pill (installMode.js) and marks the bar so it
// can tighten on narrow phones while the pill is there. The pill hides with the rest of the bar
// (sideUiHidden.js, via .qs-off on the dock).
import { installMode } from './installMode.js';

export function syncInstallApp(waitOver) {
  const box = document.getElementById('qs-install');
  if (!box) return;
  const mode = installMode(waitOver);
  box.hidden = !mode;
  box.dataset.mode = mode;
  box.classList.toggle('qs-inst-wait', mode === 'wait');
  box.closest('.qs-dock')?.classList.toggle('qs-has-inst', !!mode);
  const go = box.querySelector('.qs-inst-go');
  const sheet = document.getElementById('qs-inst-sheet');
  if (mode === 'ios') { go.setAttribute('aria-controls', 'qs-inst-sheet'); go.setAttribute('aria-expanded', String(!!sheet && !sheet.hidden)); }
  else { go.removeAttribute('aria-controls'); go.removeAttribute('aria-expanded'); if (sheet) sheet.hidden = true; }
}

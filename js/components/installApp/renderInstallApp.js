// "Install app" pill in the bottom quick-search bar, between the search pill and the back-to-top
// slot: installing the site like subscribing to a channel. Chrome, Edge and Android: a tap opens
// the browser's install prompt (installPrompt.js, listening from page load); a dismissed prompt
// hides the pill for 30 days. iPhone and iPad: a tap opens a small sheet with the Share, then Add
// to Home Screen step, Not now (30 days) and Got it. Never shown when the site runs installed or
// after appinstalled. While a browser that can offer install has not yet, the pill's room is kept
// invisible (installMode 'wait') so it fades in without moving the search pill; the room is let go
// on the first tap or key press, or after 6 s. Rendered from app.js's idle callback right after
// renderQuickSearch (static import, so the offline core crawl keeps it). Events: app_install_click
// (platform prompt or ios); app_installed is sent by installPrompt.js.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { installPrompt } from '../../offline/installPrompt.js';
import { setInstallOff } from '../../storage/setInstallOff.js';
import { installAppHtml } from './installAppHtml.js';
import { installSheetHtml } from './installSheetHtml.js';
import { syncInstallApp } from './syncInstallApp.js';

const OFF_DAYS = 30;
let waitOver = false;

export function renderInstallApp() {
  const dock = document.getElementById('qs-dock');
  if (!dock) return;
  let box = document.getElementById('qs-install');
  let sheet = document.getElementById('qs-inst-sheet');
  if (box) { // language change: redraw the labels, keep the state
    box.innerHTML = installAppHtml();
    const open = !sheet.hidden;
    sheet.innerHTML = installSheetHtml();
    sheet.hidden = !open;
    syncInstallApp(waitOver);
    return;
  }
  box = document.createElement('div');
  box.id = 'qs-install';
  box.className = 'qs-inst';
  box.hidden = true;
  box.innerHTML = installAppHtml();
  dock.insertBefore(box, dock.querySelector('.qs-slot-r'));
  sheet = document.createElement('div');
  sheet.id = 'qs-inst-sheet';
  sheet.className = 'qs-inst-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-labelledby', 'qs-inst-title');
  sheet.hidden = true;
  sheet.innerHTML = installSheetHtml();
  dock.appendChild(sheet);

  const sync = () => syncInstallApp(waitOver);
  const setSheet = open => {
    sheet.hidden = !open;
    box.querySelector('.qs-inst-go')?.setAttribute('aria-expanded', String(open));
  };
  const turnOff = () => { setInstallOff(OFF_DAYS); setSheet(false); sync(); };

  box.addEventListener('click', async e => {
    if (e.target.closest('.qs-inst-x')) return turnOff();
    if (!e.target.closest('.qs-inst-go')) return;
    if (box.dataset.mode === 'ios') {
      if (sheet.hidden) trackEvent('app_install_click', { platform: 'ios' });
      setSheet(sheet.hidden);
      if (!sheet.hidden) sheet.querySelector('.qs-inst-ok').focus();
      return;
    }
    const p = installPrompt(true);
    if (!p) return sync();
    trackEvent('app_install_click', { platform: 'prompt' });
    p.prompt();
    const choice = await p.userChoice.catch(() => null);
    if (choice?.outcome === 'dismissed') setInstallOff(OFF_DAYS);
    sync();
  });
  sheet.addEventListener('click', e => {
    if (e.target.closest('.qs-inst-not')) turnOff();
    else if (e.target.closest('.qs-inst-ok')) { setSheet(false); box.querySelector('.qs-inst-go').focus(); }
  });
  sheet.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setSheet(false); box.querySelector('.qs-inst-go').focus(); }
  });
  document.addEventListener('click', e => { if (!sheet.hidden && !box.contains(e.target) && !sheet.contains(e.target)) setSheet(false); });

  const release = () => { if (waitOver) return; waitOver = true; sync(); };
  ['pointerdown', 'keydown'].forEach(type => window.addEventListener(type, release, { once: true, capture: true, passive: true }));
  setTimeout(release, 6000);
  window.addEventListener('qb-install-change', sync);
  // Route changes (body[data-page]) and a tab coming back (a choice made in another tab).
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['data-page'] });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  sync();
}

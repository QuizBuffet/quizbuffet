// The browser's "install this app" offer (Chrome, Edge and Android: beforeinstallprompt), kept for
// the Install app pill in the bottom search bar (components/installApp) and the Add to home screen
// button shown after a course is saved. app.js imports this module statically, so the listener is
// on from page load. Null until the browser offers it, after it is used, or once the site is
// installed. Every change fires the window event qb-install-change; appinstalled also turns the
// Install app pill off for good and sends app_installed.
import { setInstallOff } from '../storage/setInstallOff.js';
import { trackEvent } from '../analytics/trackEvent.js';

let deferred = null;
const changed = () => window.dispatchEvent(new Event('qb-install-change'));
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; changed(); });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    setInstallOff('installed');
    trackEvent('app_installed');
    changed();
  });
}

export function installPrompt(take) {
  const e = deferred;
  if (take && e) { deferred = null; changed(); }
  return e;
}

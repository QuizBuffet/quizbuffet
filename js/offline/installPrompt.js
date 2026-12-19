// The browser's "install this app" offer (Chrome and Android: beforeinstallprompt), kept for
// the Add to home screen button shown after a course is saved. Null until the browser offers it,
// after it is used, or once the site is installed.
let deferred = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', () => { deferred = null; });
}

export function installPrompt(take) {
  const e = deferred;
  if (take) deferred = null;
  return e;
}

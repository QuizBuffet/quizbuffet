// True when the site already runs as an installed app (home screen or desktop app window).
export function isStandalone() {
  return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

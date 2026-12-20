// True while the Install app button is turned off: "Not now" or its close button (30 days), a
// dismissed install prompt (30 days), or after the app was installed ('installed', for good).
// localStorage qb_install_off, kept through the 90-day inactivity reset.
export function getInstallOff() {
  try {
    const v = localStorage.getItem('qb_install_off');
    if (!v) return false;
    return v === 'installed' || Number(v) > Date.now();
  } catch { return false; }
}

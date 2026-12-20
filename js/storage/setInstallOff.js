// Turns the Install app button off for `days` days, or for good with 'installed' (getInstallOff.js).
export function setInstallOff(days) {
  try {
    localStorage.setItem('qb_install_off', days === 'installed' ? 'installed' : String(Date.now() + days * 86400000));
  } catch { /* storage full or blocked: the button simply shows again */ }
}

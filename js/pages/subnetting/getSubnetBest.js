// Best streak per drill on this device: localStorage.qb_subnet_best = { subnet, binary, ports }
// (kept through the 90-day inactivity reset).
export function getSubnetBest() {
  try {
    const v = JSON.parse(localStorage.getItem('qb_subnet_best'));
    return v && typeof v === 'object' ? v : {};
  } catch (_) { return {}; }
}

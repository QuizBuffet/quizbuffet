// NAT type from srflx candidates ([{ ip, port, base }], gatherSrflx). Two STUN servers on
// different hosts saw the same local socket at the same public IP but different ports: the
// router picks a new port per destination (symmetric, endpoint-dependent mapping), so two
// phones on different networks will very likely not reach each other without a relay. Same
// port: a friendlier NAT. Different IPs are ignored (a phone with Wi-Fi and mobile data on).
// Returns 'none' (no srflx: UDP to STUN blocked), 'symmetric' or 'cone'.
export function classifyNat(cands) {
  if (!cands.length) return 'none';
  const seen = new Map();
  for (const c of cands) {
    const key = `${c.base}|${c.ip}`;
    const ports = seen.get(key) || new Set();
    ports.add(c.port);
    seen.set(key, ports);
  }
  return [...seen.values()].some(p => p.size > 1) ? 'symmetric' : 'cone';
}

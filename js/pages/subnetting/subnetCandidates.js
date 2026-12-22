// Plausible wrong answers for a subnetting question, most tempting first: the neighbouring
// subnets, the network or broadcast mixed up, one prefix off, and the classic counting slips.
import { intToIp } from './intToIp.js';
import { prefixToMask } from './prefixToMask.js';
import { subnetInfo } from './subnetInfo.js';

export function subnetCandidates(info, kind) {
  const ok = n => (n >= 0 && n <= 0xFFFFFFFF ? intToIp(n) : null);
  const near = [info.prefix - 1, info.prefix + 1].filter(p => p >= 1 && p <= 30).map(p => subnetInfo(info.ip, p));
  const s = info.size;
  if (kind === 'network') return [ok(info.network + s), ok(info.broadcast), ok(info.network - s), ...near.map(n => ok(n.network)), ok(info.first)];
  if (kind === 'broadcast') return [ok(info.last), ok(info.broadcast + s), ok(info.network), ...near.map(n => ok(n.broadcast)), ok(info.broadcast - s)];
  if (kind === 'first') return [ok(info.network), ok(info.first + s), ...near.map(n => ok(n.first)), ok(info.last), ok(info.network + 2)];
  if (kind === 'last') return [ok(info.broadcast), ok(info.last - s), ...near.map(n => ok(n.last)), ok(info.first), ok(info.broadcast - 2)];
  if (kind === 'hosts') {
    const h = 32 - info.prefix;
    return [s, s - 1, 2 ** (h + 1) - 2, 2 ** (h - 1) - 2, 2 ** h + 2].map(n => n.toLocaleString('en-US'));
  }
  const ps = [1, -1, 2, -2, 8, -8].map(d => info.prefix + d).filter(p => p >= 1 && p <= 32);
  if (kind === 'mask') return ps.map(p => intToIp(prefixToMask(p)));
  return ps.map(p => `/${p}`);
}

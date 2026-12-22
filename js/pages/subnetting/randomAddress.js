// A random IPv4 address for a prefix: half the time private (RFC 1918, only a block the prefix
// fits in), else a public-looking unicast one (first octet 1 to 223, never 10, 127, 169.254,
// 172.16/12 or 192.168). Returned as an unsigned 32-bit number.
import { randInt } from './randInt.js';
import { ipToInt } from './ipToInt.js';

export function randomAddress(prefix) {
  const r = () => randInt(0, 255);
  if (Math.random() < 0.5) {
    const kind = randInt(0, 2);
    if (kind === 2 && prefix >= 16) return ipToInt(`192.168.${r()}.${r()}`);
    if (kind >= 1 && prefix >= 12) return ipToInt(`172.${randInt(16, 31)}.${r()}.${r()}`);
    return ipToInt(`10.${r()}.${r()}.${r()}`);
  }
  for (;;) {
    const a = randInt(1, 223);
    const b = r();
    if (a === 10 || a === 127 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) continue;
    return ipToInt(`${a}.${b}.${r()}.${r()}`);
  }
}

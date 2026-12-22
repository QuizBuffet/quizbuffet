// Everything about one IPv4 address and prefix (/1 to /30, where the first and last addresses
// are the network and broadcast). Numbers are unsigned 32-bit; `oct` is the 0-based octet that
// holds the last network bit and `block` the subnet size in that octet (256 minus its mask value).
import { prefixToMask } from './prefixToMask.js';

export function subnetInfo(ip, prefix) {
  const mask = prefixToMask(prefix);
  const network = (ip & mask) >>> 0;
  const size = 2 ** (32 - prefix);
  const broadcast = network + size - 1;
  const oct = Math.ceil(prefix / 8) - 1;
  const maskOct = (mask >>> (24 - (8 * oct))) & 255;
  return { ip, prefix, mask, network, broadcast, first: network + 1, last: broadcast - 1,
    hosts: size - 2, size, oct, maskOct, block: 256 - maskOct };
}

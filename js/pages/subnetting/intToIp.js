// Unsigned 32-bit number to dotted decimal ("192.168.1.10").
export function intToIp(n) {
  return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

// "192.168.1.10" (four octets 0 to 255) to an unsigned 32-bit number.
export function ipToInt(ip) {
  return ip.split('.').reduce((n, o) => (n * 256) + Number(o), 0) >>> 0;
}

// A typed dotted-decimal address to an unsigned 32-bit number, or null when it is not four
// octets 0 to 255. Spaces anywhere are ignored ("192 . 168.1.0" reads as 192.168.1.0).
import { ipToInt } from './ipToInt.js';

export function parseIp(text) {
  const s = String(text).replace(/\s+/g, '');
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(s)) return null;
  if (s.split('.').some(o => Number(o) > 255)) return null;
  return ipToInt(s);
}

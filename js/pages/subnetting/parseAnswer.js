// A typed answer to the canonical form its question compares with (q.key), or null when the
// text is not in the expected format. Spaces are ignored everywhere.
//   ip, mask  dotted decimal, four octets 0 to 255 ("192.168.1.0")
//   count     whole number, commas allowed ("1,022")
//   prefix    "/26" or "26" (0 to 32), read as "/26"
//   dec       whole number
//   bin       one to eight 0s and 1s, padded to eight bits
//   hex       one to four hex digits, "0x" allowed, read in upper case without leading zeros
import { parseIp } from './parseIp.js';
import { intToIp } from './intToIp.js';

export function parseAnswer(input, text) {
  const s = String(text).replace(/\s+/g, '');
  if (input === 'ip' || input === 'mask') {
    const n = parseIp(s);
    return n == null ? null : intToIp(n);
  }
  if (input === 'count' || input === 'dec') {
    const d = input === 'count' ? s.replace(/,/g, '') : s;
    return /^\d{1,10}$/.test(d) ? String(Number(d)) : null;
  }
  if (input === 'prefix') {
    const m = /^\/?(\d{1,2})$/.exec(s);
    return m && Number(m[1]) <= 32 ? `/${Number(m[1])}` : null;
  }
  if (input === 'bin') return /^[01]{1,8}$/.test(s) ? s.padStart(8, '0') : null;
  if (input === 'hex') {
    const m = /^(?:0x)?([0-9a-f]{1,4})$/i.exec(s);
    return m ? parseInt(m[1], 16).toString(16).toUpperCase() : null;
  }
  return null;
}

// Crockford base32 back to bytes; O reads as 0 and I or L as 1. Returns null on any other character.
import { B32 } from './base32Encode.js';

export function base32Decode(text) {
  const s = String(text).toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1');
  const out = [];
  let bits = 0, val = 0;
  for (const ch of s) {
    const v = B32.indexOf(ch);
    if (v < 0) return null;
    val = ((val << 5) | v) & 0xfff;
    bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 0xff); bits -= 8; }
  }
  return out;
}

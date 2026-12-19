// Bytes to Crockford base32 (no I, L, O, U), so a result code survives being read aloud or retyped.
export const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

export function base32Encode(bytes) {
  let out = '', bits = 0, val = 0;
  for (const b of bytes) {
    val = (val << 8) | b;
    bits += 8;
    while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; }
    val &= 0xff;
  }
  if (bits > 0) out += B32[(val << (5 - bits)) & 31];
  return out;
}

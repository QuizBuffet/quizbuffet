// Mask (unsigned 32-bit) to its prefix length, or -1 when the 1 bits are not contiguous.
export function maskToPrefix(mask) {
  let p = 0;
  while (p < 32 && (mask >>> (31 - p)) & 1) p++;
  return ((mask << p) >>> 0) === 0 || p === 32 ? p : -1;
}

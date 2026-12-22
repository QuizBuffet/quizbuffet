// The place values of the 1 bits of an octet, joined with " + " ("128 + 64 + 8"), or "0".
export function placeSum(n) {
  const parts = [128, 64, 32, 16, 8, 4, 2, 1].filter(v => n & v);
  return parts.length ? parts.join(' + ') : '0';
}

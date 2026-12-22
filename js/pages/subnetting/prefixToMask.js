// Prefix length (0 to 32) to the mask as an unsigned 32-bit number (/26 -> 255.255.255.192).
export function prefixToMask(prefix) {
  return prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0;
}

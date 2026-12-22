// Unsigned 32-bit address or mask as four groups of eight bits ("11111111.11111111.11111111.11000000").
import { toBin8 } from './toBin8.js';

export function ipToBin(n) {
  return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].map(toBin8).join('.');
}

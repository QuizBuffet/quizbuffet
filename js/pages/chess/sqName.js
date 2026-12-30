// Square index (a1 = 0, h8 = 63) to its name, 'e4'.
export function sqName(sq) {
  return String.fromCharCode(97 + (sq & 7)) + ((sq >> 3) + 1);
}

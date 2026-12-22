// 0 to 255 as eight binary digits ("11000000").
export function toBin8(n) {
  return n.toString(2).padStart(8, '0');
}

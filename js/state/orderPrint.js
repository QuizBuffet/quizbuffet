// A short fingerprint (FNV-1a) of a saved session order string, so a saved session slot is used
// only with the order it was cut from (a retake or a ?q= link writes a new order).
export function orderPrint(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}

// True when the letters typed into a Complete the Words gap match the missing letters.
export function gapRight(given, gap) {
  return String(given || '').trim().toLowerCase() === String(gap).toLowerCase();
}

// Dollars and cents for the hub's mental math warm-up: 756 -> "$7.56"; whole dollars in a stem
// read "$42" (whole: true). Integer cents only, so every answer is exact.
export function money(cents, whole = false) {
  const d = Math.floor(cents / 100);
  const c = String(cents % 100).padStart(2, '0');
  return whole && cents % 100 === 0 ? `$${d}` : `$${d}.${c}`;
}

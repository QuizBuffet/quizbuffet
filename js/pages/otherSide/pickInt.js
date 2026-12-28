// A whole number from lo to hi (both included) drawn from a seeded random function.
export function pickInt(rand, lo, hi) {
  return lo + Math.floor(rand() * (hi - lo + 1));
}

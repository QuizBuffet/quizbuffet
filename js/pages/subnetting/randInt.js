// Random whole number from min to max, both included.
export function randInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

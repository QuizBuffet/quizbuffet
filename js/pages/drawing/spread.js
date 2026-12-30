// Mean and coefficient of variation (spread / mean) of a list of numbers.
export function spread(list) {
  const m = list.reduce((s, v) => s + v, 0) / list.length;
  const sd = Math.sqrt(list.reduce((s, v) => s + (v - m) ** 2, 0) / list.length);
  return { m, cv: m > 0 ? sd / m : 1 };
}

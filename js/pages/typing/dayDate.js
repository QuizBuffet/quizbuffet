// A local calendar day number (flashDay) as a Date at that day's local midnight.
export function dayDate(day) {
  return new Date(1970, 0, 1 + day);
}

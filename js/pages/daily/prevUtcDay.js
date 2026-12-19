// The UTC date before a YYYY-MM-DD date, to tell whether a streak carries on.
export function prevUtcDay(day) {
  return new Date(Date.parse(`${day}T00:00:00Z`) - 864e5).toISOString().slice(0, 10);
}

// The daily's date: today in UTC as YYYY-MM-DD, so a new set opens at 00:00 UTC for everyone.
export function utcDay(ms = Date.now()) {
  return new Date(ms).toISOString().slice(0, 10);
}

// The paper's issue number: the day of the year of the daily's UTC date (December 21 is No. 355),
// so every phone prints the same number on the same day.
export function dbfIssue(day) {
  const year = Number(day.slice(0, 4));
  return Math.round((Date.parse(`${day}T00:00:00Z`) - Date.UTC(year, 0, 1)) / 864e5) + 1;
}

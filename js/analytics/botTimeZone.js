// The browser's IANA time zone name, or '' when Intl cannot tell (used by botSignals.js).
export function botTimeZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) { return ''; }
}

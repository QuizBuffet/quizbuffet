// Today's local calendar day as a whole number (days since 1970-01-01 in this phone's time
// zone), so "tomorrow" means after midnight here, not 24 hours later.
export function flashDay(now = Date.now()) {
  return Math.floor((now - new Date(now).getTimezoneOffset() * 60000) / 86400000);
}

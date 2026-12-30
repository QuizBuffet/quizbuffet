// Today's date on US Eastern Time (America/New_York) as 'YYYY-MM-DD'. The Daily 10 runs on this
// one clock (owner 2026-12-30), so every player in the US gets the same set until midnight ET.
const FMT = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' });

export function etDay(now = Date.now()) {
  return FMT.format(now);
}

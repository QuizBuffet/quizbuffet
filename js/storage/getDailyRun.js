// Today's run of one daily (scope 'mix' or a cert slug) from qb_daily_run, or null. A run from
// another day is ignored: an unfinished daily from yesterday is simply over.
export function getDailyRun(scope, day) {
  try {
    const run = (JSON.parse(localStorage.getItem('qb_daily_run')) || {})[scope];
    return run && run.day === day ? run : null;
  } catch (_) { return null; }
}

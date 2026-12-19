// Saves one daily's run in qb_daily_run (localStorage, so one try per day survives closing the
// tab) and drops runs from other days. A run with an answer counts today toward the study streak.
import { markStudyDay } from './markStudyDay.js';

export function saveDailyRun(scope, run) {
  try {
    const all = JSON.parse(localStorage.getItem('qb_daily_run')) || {};
    all[scope] = run;
    for (const k of Object.keys(all)) if (all[k].day !== run.day) delete all[k];
    localStorage.setItem('qb_daily_run', JSON.stringify(all));
    if (run.res && run.res.length) markStudyDay();
  } catch (_) {}
}

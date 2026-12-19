// Refreshes saved courses whenever the connection comes back (registered once per page load).
import { refreshSavedCourses } from './refreshSavedCourses.js';

let on = false;

export function watchOnline() {
  if (on) return;
  on = true;
  window.addEventListener('online', () => refreshSavedCourses(true));
}

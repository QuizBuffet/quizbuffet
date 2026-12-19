// Stores a class run (see getClassRun.js), keeping only the CLASS.RUNS_MAX most recent quizzes.
import { CLASS } from '../../data/classQuiz.js';

export function saveClassRun(id, run) {
  try {
    const all = JSON.parse(localStorage.getItem('qb_class') || '{}');
    all[id] = { ...run, at: Date.now() };
    const keep = Object.entries(all).sort((a, b) => b[1].at - a[1].at).slice(0, CLASS.RUNS_MAX);
    localStorage.setItem('qb_class', JSON.stringify(Object.fromEntries(keep)));
  } catch (_) {}
}

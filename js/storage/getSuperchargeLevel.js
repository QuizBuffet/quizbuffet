// Supercharge level from stored progress: 2 once any domain is completed, 1 after
// SUPERCHARGE_LEVEL1_ANSWERS answered questions across every test, else 0. "Unlock all" is 2.
// Progress lives in qb_<cert>--<domain> as { answers: { id: bool }, completed } (old files:
// { correct: [], failed: [] }); other qb_ keys with "--" (errs, flags, hist) have neither shape.
import { getSupercharge } from './getSupercharge.js';
import { SUPERCHARGE_LEVEL1_ANSWERS } from '../data/modes.js';

export function getSuperchargeLevel() {
  let answered = 0;
  let completed = false;
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith('qb_') || !key.includes('--')) continue;
      let d;
      try { d = JSON.parse(localStorage.getItem(key)); } catch (_) { continue; }
      if (!d || typeof d !== 'object' || Array.isArray(d)) continue;
      if (d.answers && typeof d.answers === 'object') answered += Object.keys(d.answers).length;
      else if (Array.isArray(d.correct) || Array.isArray(d.failed)) answered += (d.correct || []).length + (d.failed || []).length;
      else continue;
      if (d.completed) completed = true;
    }
  } catch (_) {}
  const unlockedAll = getSupercharge().unlockedAll;
  const level = unlockedAll || completed ? 2 : answered >= SUPERCHARGE_LEVEL1_ANSWERS ? 1 : 0;
  return { level, answered, completed, unlockedAll };
}

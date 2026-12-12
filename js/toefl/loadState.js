// Reads saved progress (answers, timers, current item) for this form from localStorage.
import { getForm } from './getForm.js';

export function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(`qb_toefl_${getForm()}`) || 'null');
    if (s && s.sections) return s;
  } catch {}
  return { mode: null, sections: {} };
}

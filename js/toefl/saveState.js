// Writes progress for this form to localStorage so a refresh loses nothing typed or chosen.
import { getForm } from './getForm.js';

export function saveState(state) {
  try { localStorage.setItem(`qb_toefl_${getForm()}`, JSON.stringify(state)); } catch {}
}

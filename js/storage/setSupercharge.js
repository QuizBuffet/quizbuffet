// Merges a change ({ open } or { unlockedAll }) into the stored Supercharge preference.
import { getSupercharge } from './getSupercharge.js';

export function setSupercharge(change) {
  try {
    localStorage.setItem('qb_supercharge', JSON.stringify({ ...getSupercharge(), ...change }));
  } catch (_) {}
}

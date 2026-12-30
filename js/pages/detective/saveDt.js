// Stores the detective record (see getDt).
import { DT } from '../../data/detective.js';

export function saveDt(store) {
  try { localStorage.setItem(DT.KEY, JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}

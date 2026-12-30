// This browser's detective cases: localStorage.qb_detective = { c: { <case id>: [choice picked,
// hint used 0 or 1] }, h: { <case id>: 1 } hints opened on a case not yet answered, plays }.
import { DT } from '../../data/detective.js';

export function getDt() {
  try { return { c: {}, h: {}, plays: 0, ...JSON.parse(localStorage.getItem(DT.KEY) || '{}') }; } catch { return { c: {}, h: {}, plays: 0 }; }
}

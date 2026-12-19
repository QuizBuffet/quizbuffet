// Remembers a reported question so its control shows "Thanks, reported" from then on (latest 500).
import { getReported } from './getReported.js';

export function markReported(qid) {
  try {
    const list = getReported().filter(x => x !== qid);
    list.push(qid);
    localStorage.setItem('qb_reported', JSON.stringify(list.slice(-500)));
  } catch (_) {}
}

// Remembers the questions of the domain quiz session just built (qbs_<key>_sq), so a reload
// mid-session resumes the same session: same questions, same position, same size. start is the
// order position the session began at; end is the order position after its last question, where
// the next session starts (finishSessionSlot).
import { orderPrint } from './orderPrint.js';
import { sessionQid } from './sessionQid.js';

export function saveSessionSlot(storageKey, queue) {
  try {
    const raw = sessionStorage.getItem(`qbs_${storageKey}`) || '';
    const order = JSON.parse(raw || '[]').map(String);
    const start = parseInt(sessionStorage.getItem(`qbs_${storageKey}_idx`) || '0');
    const ids = queue.map(sessionQid);
    const end = Math.max(start + ids.length, ...ids.map(id => order.indexOf(String(id)) + 1));
    sessionStorage.setItem(`qbs_${storageKey}_sq`, JSON.stringify({ fp: orderPrint(raw), start, end, ids }));
  } catch (_) {}
}

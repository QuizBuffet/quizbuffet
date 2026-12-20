// The domain quiz session saved by saveSessionSlot, as { queue, index } (index = questions
// already answered in it), or null when there is none, it belongs to another order, or the bank
// no longer holds one of its questions.
import { orderPrint } from './orderPrint.js';
import { sessionQid } from './sessionQid.js';

export function resumeSessionSlot(storageKey, questions) {
  try {
    const slot = JSON.parse(sessionStorage.getItem(`qbs_${storageKey}_sq`) || 'null');
    const raw = sessionStorage.getItem(`qbs_${storageKey}`);
    if (!slot || !raw || slot.fp !== orderPrint(raw)) return null;
    const index = parseInt(sessionStorage.getItem(`qbs_${storageKey}_idx`) || '0') - slot.start;
    if (index < 0 || index > slot.ids.length) return null;
    const byId = new Map(questions.map(q => [String(sessionQid(q)), q]));
    const queue = slot.ids.map(id => byId.get(String(id)));
    return queue.every(Boolean) ? { queue, index } : null;
  } catch (_) { return null; }
}

// A domain quiz session reached its results: the next session starts after the last question of
// this one in the saved order (not just "answers given" further on, which would show again a
// question the session skipped because it was already answered right), and the slot is dropped.
export function finishSessionSlot(storageKey) {
  try {
    const slot = JSON.parse(sessionStorage.getItem(`qbs_${storageKey}_sq`) || 'null');
    sessionStorage.removeItem(`qbs_${storageKey}_sq`);
    if (!slot) return;
    const pos = parseInt(sessionStorage.getItem(`qbs_${storageKey}_idx`) || '0');
    sessionStorage.setItem(`qbs_${storageKey}_idx`, Math.max(pos, slot.end));
  } catch (_) {}
}

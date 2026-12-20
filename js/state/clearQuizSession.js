// Drops a quiz session's sessionStorage state (order, position, results screen, pending
// explanation, retake flag) so the next visit to that quiz starts a fresh shuffle.
export function clearQuizSession(storageKey) {
  ['', '_idx', '_failed', '_screen', '_session_ids', '_wrong', '_retake', '_shown', '_sq']
    .forEach(s => sessionStorage.removeItem(`qbs_${storageKey}${s}`));
}

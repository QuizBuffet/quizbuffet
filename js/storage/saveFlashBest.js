// Stores a new best Flashcards round score for a scope (see getFlashBest.js).
export function saveFlashBest(scope, points) {
  try {
    const all = JSON.parse(localStorage.getItem('qb_flash_best')) || {};
    all[scope] = points;
    localStorage.setItem('qb_flash_best', JSON.stringify(all));
  } catch (_) {}
}

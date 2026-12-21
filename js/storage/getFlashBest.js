// Best Flashcards round score for a scope (<cert>--<domain|__mix__>): localStorage qb_flash_best =
// { scope: points }, kept through the 90-day reset (every qb_flash_ key is). 0 when none.
export function getFlashBest(scope) {
  try { return (JSON.parse(localStorage.getItem('qb_flash_best')) || {})[scope] || 0; } catch (_) { return 0; }
}

// Best round score for a scope (localStorage qb_scramble_best = { "<cert>--<domain|__mix__>": points }).
export function getScrBest(scope) {
  try { return (JSON.parse(localStorage.getItem('qb_scramble_best')) || {})[scope] || 0; } catch (_) { return 0; }
}

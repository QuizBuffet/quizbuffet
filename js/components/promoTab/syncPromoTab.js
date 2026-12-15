// Shows or hides the side tab for the current view. Same rule as the quick-search pill
// (syncQuickSearch.js): gone while a test is running (the SPA quiz route, first question
// through results, and the TOEFL practice test) and while the cookie banner is open.
export function syncPromoTab() {
  const root = document.getElementById('promo-tab');
  if (!root) return;
  const testing = document.body.dataset.page === 'quiz' || !!document.getElementById('toefl-app');
  root.hidden = testing || !!document.getElementById('qb-consent');
}

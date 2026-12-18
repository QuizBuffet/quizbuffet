// The one rule for the floating side UI (quick-search pill, "More from us" tab, Roadmaps tab):
// hidden while a test is running (the SPA quiz route, first question through results, and the
// TOEFL practice test) and while the cookie banner is open.
export function sideUiHidden() {
  const testing = document.body.dataset.page === 'quiz' || !!document.getElementById('toefl-app');
  return testing || !!document.getElementById('qb-consent');
}

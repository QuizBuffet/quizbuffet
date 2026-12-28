// The one rule for the floating side UI (quick-search pill and its Install app pill, "More from us" tab, Roadmaps tab,
// Saved courses tab):
// hidden while a test is running (the SPA quiz route, first question through results, the Quiz
// Party join page, and the TOEFL practice test), while the cookie banner is open, and on the Other
// Side hub (/skills/, owner design 2026-12-28: no side tabs or search bar there).
export function sideUiHidden() {
  const testing = ['quiz', 'party'].includes(document.body.dataset.page) || !!document.getElementById('toefl-app');
  return testing || !!document.getElementById('qb-consent') || !!document.querySelector('#seo-static.os-hub');
}

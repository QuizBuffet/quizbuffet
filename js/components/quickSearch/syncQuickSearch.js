// Shows or hides the quick-search pill for the current view. Hidden while a test is running
// (the SPA quiz route: first question through results, and the TOEFL practice test) and while
// the cookie banner is open; the round top/bottom buttons then go back to their usual corner.
export function syncQuickSearch() {
  const dock = document.getElementById('qs-dock');
  if (!dock) return;
  const testing = document.body.dataset.page === 'quiz' || !!document.getElementById('toefl-app');
  const off = testing || !!document.getElementById('qb-consent');
  dock.classList.toggle('qs-off', off);
  document.body.classList.toggle('qs-on', !off);
  if (off) dock.querySelector('.qs-sheet')?.setAttribute('hidden', '');
}

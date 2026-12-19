// Remembers which test was practiced last (qb_recent, newest first, one entry per test, at most
// 5): { c: cert, d: domain slug or '__mix__' for the cert-wide mixed quiz, at: ms }. Called where
// a practice answer is saved (saveCorrectAnswer / saveFailedAnswer); read by the home page's
// "Pick up where you left off" card. Cleared by the 90-day inactivity reset with the progress it
// points to.
export function touchRecent(storageKey) {
  try {
    const [c, d] = String(storageKey).split('--');
    if (!c || !d) return;
    const mix = location.pathname.startsWith(`/${c}/mix/`);
    const list = (JSON.parse(localStorage.getItem('qb_recent')) || []).filter(r => r.c !== c);
    list.unshift({ c, d: mix ? '__mix__' : d, at: Date.now() });
    localStorage.setItem('qb_recent', JSON.stringify(list.slice(0, 5)));
  } catch (_) {}
}

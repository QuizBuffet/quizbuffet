// Saves the "my tests" list for /daily/ (see getMyTests.js).
export function setMyTests(list) {
  try { localStorage.setItem('qb_daily_tests', JSON.stringify(list)); } catch (_) {}
}

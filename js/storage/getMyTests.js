// The tests a visitor picked as "my tests" on /daily/ (cert slugs, in the order picked).
export function getMyTests() {
  try {
    const list = JSON.parse(localStorage.getItem('qb_daily_tests'));
    return Array.isArray(list) ? list.filter(s => typeof s === 'string') : [];
  } catch (_) { return []; }
}

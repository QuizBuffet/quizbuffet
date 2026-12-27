// Typing progress on this device: localStorage.qb_typing = { books: { <slug>: { p next page,
// s start day, s0 first start day, d days allowed, c characters, e wrong keys, ms typing time,
// log: { <day>: pages }, f finish day } }, lessons: { <id>: [best wpm, its accuracy] }, wpm,
// kb the chosen keyboard ('qwerty' or 'azerty') }.
// Days are local calendar days (flashDay). Kept through the 90-day inactivity reset.
export function getTyping() {
  let v = null;
  try { v = JSON.parse(localStorage.getItem('qb_typing')); } catch (_) { /* unreadable: start fresh */ }
  if (!v || typeof v !== 'object') v = {};
  if (!v.books || typeof v.books !== 'object') v.books = {};
  if (!v.lessons || typeof v.lessons !== 'object') v.lessons = {};
  return v;
}

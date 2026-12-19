// Moves a question to the current position of the saved session order, so a ?q= deep link
// (a pasted copy credit) opens the quiz on that question and the session goes on from there.
export function pinQuestion(storageKey, id) {
  const key = `qbs_${storageKey}`;
  const order = JSON.parse(sessionStorage.getItem(key) || 'null');
  if (!order) return;
  const pos = parseInt(sessionStorage.getItem(`${key}_idx`) || '0');
  const rest = order.filter(x => String(x) !== String(id));
  rest.splice(Math.min(pos, rest.length), 0, id);
  sessionStorage.setItem(key, JSON.stringify(rest));
}

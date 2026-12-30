// Where a case stands for this browser: 'new' (not answered), 'right' (right, no hint: 1 point),
// 'hint' (right with the hint: no point) or 'wrong'.
export function caseState(store, c) {
  const got = store.c[c.id];
  if (!got) return 'new';
  if (got[0] !== c.answer) return 'wrong';
  return got[1] ? 'hint' : 'right';
}

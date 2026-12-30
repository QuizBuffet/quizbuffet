// The first case this browser has not answered yet, or null when all are closed.
export function nextCase(store, cases) {
  return cases.find(c => !store.c[c.id]) || null;
}

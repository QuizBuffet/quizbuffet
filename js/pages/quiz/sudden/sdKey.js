// One id for a question across every domain of a cert (ids repeat between domain files).
export function sdKey(q) {
  return `${q._storageKey}#${q.id}`;
}

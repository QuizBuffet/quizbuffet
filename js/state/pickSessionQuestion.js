// Finds a session list entry's question in a mixed quiz pool. byQid maps sessionQid -> question;
// a bare id (a session saved before mixed sessions used "<domain>#<id>") falls back to the first
// question with that id.
export function pickSessionQuestion(byQid, pool, id) {
  if (byQid[id]) return byQid[id];
  if (String(id).includes('#')) return null;
  return pool.find(q => String(q.id) === String(id)) || null;
}

// Turns one domain's entry in the chunk index into question stubs: { id, difficulty } plus where
// to find the full question (resolveStub.js). Stubs are enough to build and resume a session order
// (getSessionQueue, the mixed shuffle, retakes, Review Flagged); the text loads only when shown.
const DIFF = ['easy', 'medium', 'medium-hard', 'hard'];

export function indexStubs(entry, k, certSlug, domain, storageKey) {
  const out = [];
  let pos = 0;
  for (const [first, count] of entry.r || []) {
    for (let i = 0; i < count; i++, pos++) {
      out.push({
        id: first + i,
        difficulty: DIFF[entry.f?.[pos]] || '',
        _stub: true,
        _cert: certSlug,
        _domain: domain.slug,
        _domainName: domain.name,
        _chunk: entry.c ? Math.floor(pos / k) : null,
        ...(storageKey ? { _storageKey: storageKey } : {}),
      });
    }
  }
  return out;
}

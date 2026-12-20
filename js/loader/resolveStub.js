import { loadChunk } from './loadChunk.js';
import { loadDomain } from './loadDomain.js';

// A full question for a stub from loadQuizPool (a full question is returned as it is). Reads the
// stub's chunk, or the domain file when the domain is not chunked, when the chunk cannot be
// fetched (offline: a saved course holds the domain files, not the chunks) or when the chunk does
// not hold the id (an index from another deploy). Resolves null when the question is gone.
export async function resolveStub(stub) {
  if (!stub || !stub._stub) return stub || null;
  const find = list => list.find(q => String(q.id) === String(stub.id));
  let q = null;
  if (stub._chunk !== null && navigator.onLine !== false) {
    try { q = find(await loadChunk(stub._cert, stub._domain, stub._chunk)); } catch (_) { q = null; }
  }
  if (!q) {
    const meta = { domains: [{ slug: stub._domain, name: stub._domainName }] };
    q = find(await loadDomain(stub._cert, stub._domain, meta));
  }
  if (!q) return null;
  return { ...q, _domainName: stub._domainName, ...(stub._storageKey ? { _storageKey: stub._storageKey } : {}), ...(stub._xq ? { _xq: true } : {}) };
}

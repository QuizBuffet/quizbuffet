import { loadChunkIndex } from './loadChunkIndex.js';
import { loadDomain } from './loadDomain.js';

// How many questions a domain has, from the cert's chunk index (about 1 KB) instead of the whole
// domain file; the file is read only when the index is missing.
export async function domainCount(cert, domainSlug) {
  const ix = await loadChunkIndex(cert.slug);
  const n = ix?.d[domainSlug]?.n;
  if (typeof n === 'number') return n;
  return (await loadDomain(cert.slug, domainSlug, cert)).length;
}

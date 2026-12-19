import { loadChunkIndex } from './loadChunkIndex.js';
import { indexStubs } from './indexStubs.js';
import { loadDomain } from './loadDomain.js';
import { domainCache } from './domainCache.js';

// The practice quiz's question pool for one domain, or every domain of the cert (mix = true:
// each question carries _storageKey, its own domain's progress key), in domain then file order.
// From the chunk index it is a list of stubs, ready at once; a domain whose file is already in
// memory (the domain page loaded it) and every domain when the index is missing come as full
// questions. resolveStub.js turns a stub into the full question when it is shown.
export async function loadQuizPool(cert, domainSlug, mix = false) {
  const ix = await loadChunkIndex(cert.slug);
  const domains = mix ? cert.domains : cert.domains.filter(d => d.slug === domainSlug);
  const lists = await Promise.all(domains.map(async d => {
    const key = `${cert.slug}--${d.slug}`;
    const entry = ix?.d[d.slug];
    if (entry && !domainCache[key]) return indexStubs(entry, ix.k, cert.slug, d, mix ? key : null);
    const qs = await loadDomain(cert.slug, d.slug, cert);
    return mix ? qs.map(q => ({ ...q, _domainName: d.name, _storageKey: key })) : qs;
  }));
  return lists.flat();
}

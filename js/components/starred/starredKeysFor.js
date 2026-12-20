// The starred keys ("<domain>#<id>") of one cert that still point at a domain of it: every
// domain (domainSlug null) or one domain, and, when ids is given, only ids still in that domain.
import { getStarred } from '../../storage/getStarred.js';

export function starredKeysFor(cert, domainSlug = null, ids = null) {
  const domains = new Set(cert.domains.map(d => d.slug));
  const have = ids && new Set(ids.map(String));
  return getStarred(cert.slug).filter(k => {
    const i = k.indexOf('#');
    const d = k.slice(0, i);
    return domainSlug ? d === domainSlug && (!have || have.has(k.slice(i + 1))) : domains.has(d);
  });
}

// One domain file's questions, tagged for a daily: _storageKey (copy credit, review pile, the
// question's key) and _domainName (the badge; the Daily Mix adds the test name, it spans tests).
import { loadDomain } from '../../loader/loadDomain.js';

export async function loadDailyDomain(cert, domain, mix) {
  const qs = await loadDomain(cert.slug, domain.slug, cert);
  return qs.map(q => ({ ...q, _storageKey: `${cert.slug}--${domain.slug}`, _domainName: mix ? `${cert.name}: ${domain.name}` : domain.name }));
}

import { domainCache } from './domainCache.js';
import { attachSigns } from './attachSigns.js';

export function loadDomain(certSlug, domainSlug, cert) {
  const key = `${certSlug}--${domainSlug}`;
  if (domainCache[key]) return domainCache[key];

  const domainName = cert?.domains.find(d => d.slug === domainSlug)?.name || domainSlug;

  domainCache[key] = fetch(`/data/certifications/${certSlug}/${domainSlug}.json`)
    .then(res => { if (!res.ok) throw new Error('not found'); return res.json(); })
    .then(data => attachSigns((data.questions || []).map(q => ({ ...q, _domainName: domainName }))))
    .catch(() => { delete domainCache[key]; return []; });
  return domainCache[key];
}

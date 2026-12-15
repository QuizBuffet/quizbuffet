// True when a cert matches a search query (already trimmed and lowercased): name, code, vendor,
// category or its optional extra `keywords` (see js/data/certifications/extraExams.js). Shared by the home page list filter and the bottom quick-search bar.
import { LIVE_CATEGORY } from '../data/certifications/liveCategory.js';

export function certMatches(cert, f) {
  return cert.name.toLowerCase().includes(f) ||
    (cert.code || '').toLowerCase().includes(f) ||
    (cert.vendor || '').toLowerCase().includes(f) ||
    (cert.keywords || '').toLowerCase().includes(f) ||
    (LIVE_CATEGORY[cert.slug] || cert.category || 'Other').toLowerCase().includes(f);
}

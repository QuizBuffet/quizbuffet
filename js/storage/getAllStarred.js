// Every live test with starred questions on this device, in the home list order (the light cert
// index): [{ cert, keys }], keys = that cert's "<domain>#<id>" stars on its current domains.
import { certifications } from '../data/certifications/index.js';
import { starredKeysFor } from '../components/starred/starredKeysFor.js';

export function getAllStarred() {
  let any = false;
  try { any = Object.keys(localStorage).some(k => k.startsWith('qb_star_')); } catch (_) {}
  if (!any) return [];
  return certifications.map(cert => ({ cert, keys: starredKeysFor(cert) })).filter(s => s.keys.length);
}

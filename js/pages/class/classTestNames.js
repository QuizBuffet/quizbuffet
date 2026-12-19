// The test names a class quiz draws from, joined for one sentence ("CompTIA A+ and CEH").
import { getLocale } from '../../i18n/getLocale.js';

export function classTestNames(certs) {
  const names = certs.map(c => c.name);
  try { return new Intl.ListFormat(getLocale(), { type: 'conjunction' }).format(names); } catch (_) { return names.join(', '); }
}

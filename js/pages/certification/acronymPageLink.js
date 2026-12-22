// { href, text } for the "All N <code> acronyms" link to the test's acronym page
// (/<slug>/acronyms/), or null when its list is too short to have one.
import { acronymPageUrl } from '../../utils/acronymPageUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function acronymPageLink(cert, items) {
  const href = acronymPageUrl(cert.slug, items);
  if (!href) return null;
  const n = items.filter(x => x && x.a && x.d).length;
  return { href, text: t('acro.certLink', { count: n, n: fmtNum(n), code: cert.code, name: cert.name }) };
}

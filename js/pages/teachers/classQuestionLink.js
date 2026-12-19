// The practice link for question n of a saved class link (the question's own deep link,
// /<cert>/<domain>/quiz/?q=<id>), or '' when the link is not on this device or the test is gone.
import { certifications } from '../../data/certifications/index.js';
import { parseClassLink } from '../class/parseClassLink.js';

export function classQuestionLink(url, n) {
  if (!url) return '';
  const spec = parseClassLink(new URL(url).search);
  const item = spec.items[n];
  const cert = item && certifications.find(c => c.slug === spec.tests[item[0]]);
  const domain = cert?.domains[item[1] - 1];
  return domain ? `/${cert.slug}/${domain.slug}/quiz/?q=${item[2]}` : '';
}

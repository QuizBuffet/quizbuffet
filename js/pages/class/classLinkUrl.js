// The shareable class link: /class/?t=<tests>&q=<questions>[&m=<minutes>][&e=1][&n=<title>].
// Commas stay readable; the link holds everything, nothing is stored online.
import { classItemsParam } from './classItemsParam.js';

export function classLinkUrl(spec, origin = location.origin) {
  const p = new URLSearchParams();
  p.set('t', spec.tests.join(','));
  p.set('q', classItemsParam(spec));
  if (spec.minutes) p.set('m', String(spec.minutes));
  if (spec.endOnly) p.set('e', '1');
  if (spec.title) p.set('n', spec.title);
  return `${origin}/class/?${p.toString().replace(/%2C/g, ',')}`;
}

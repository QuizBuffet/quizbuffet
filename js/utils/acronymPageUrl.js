// The test's acronym page (/<slug>/acronyms/), or '' when its list is too short to get one.
// Shared by scripts/build-acronym-pages.mjs, build-seo.mjs and the SPA cert page, so all three agree.
import { ACRO_PAGE } from '../data/acronymPage.js';

export function acronymPageUrl(slug, items) {
  const n = (items || []).filter(x => x && x.a && x.d).length;
  return n >= ACRO_PAGE.MIN ? `/${slug}/${ACRO_PAGE.SLUG}/` : '';
}

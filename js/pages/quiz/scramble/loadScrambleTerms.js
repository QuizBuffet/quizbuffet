// A test's playable terms (scrambleTerms.js) from its lazy concept and acronym lists. Either
// file may be missing; the template import() paths keep both in the offline course download.
import { scrambleTerms } from './scrambleTerms.js';

export async function loadScrambleTerms(slug) {
  const [sv, ac] = await Promise.all([
    import(`../../../data/services/${slug}.js`).then(m => m.services).catch(() => []),
    import(`../../../data/acronyms/${slug}.js`).then(m => m.acronyms).catch(() => []),
  ]);
  return scrambleTerms(sv, ac);
}

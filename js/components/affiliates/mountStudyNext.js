// Fills el with the "Study next" box after lazy-loading the cert's heavy fields
// (udemyCourseUrl, studyNextLab), which are not in the eager light index.
import { certifications } from '../../data/certifications/index.js';
import { studyNextHTML } from './studyNextHTML.js';

export async function mountStudyNext(el, certSlug) {
  const light = certifications.find(c => c.slug === certSlug);
  if (!el || !light) return;
  const full = await import(`../../data/certifications/full/${certSlug}.js`)
    .then(m => m.certFull).catch(() => ({}));
  el.innerHTML = studyNextHTML({ ...light, ...full });
}

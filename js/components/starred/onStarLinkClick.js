// Click handler for the cross-test starred lists (/progress/ and the Saved tab): sets the
// session a link plays just before it is followed. A test's "Practice starred" gets that test's
// stars (startStarredPractice); "Practice all starred" clears the cross-test session
// (startAllStarred). Returns the clicked link's data-star-link value, or null.
import { getAllStarred } from '../../storage/getAllStarred.js';
import { startStarredPractice } from './startStarredPractice.js';
import { startAllStarred } from './startAllStarred.js';

export function onStarLinkClick(e) {
  const a = e.target.closest?.('[data-star-link]');
  if (!a) return null;
  const which = a.dataset.starLink;
  if (which === 'all') startAllStarred();
  if (which === 'practice') {
    const s = getAllStarred().find(x => x.cert.slug === a.dataset.starTest);
    if (s) startStarredPractice(s.cert.slug, null, s.keys);
  }
  return which;
}

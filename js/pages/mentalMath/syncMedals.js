// On screens 700px and wider every badge line shows, so each medal says it is open
// (aria-expanded true); on a phone they start closed and a tap opens one (bindMedals.js).
export const WIDE = '(min-width: 700px)';

export function syncMedals(root) {
  const wide = String(matchMedia(WIDE).matches);
  for (const b of root.querySelectorAll('.mh-medal')) b.setAttribute('aria-expanded', wide);
}

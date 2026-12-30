// The home view's own listeners that bindMm does not cover: a tap on a medal opens or closes its
// line on a phone (syncMedals keeps them open on wider screens); every redraw of the home view
// (renderMm replaces #mm-app's content) syncs the medals again, and coming back from Learn it
// puts the top of the page in view.
import { syncMedals, WIDE } from './syncMedals.js';

export function bindMedals(root) {
  root.addEventListener('click', e => {
    const b = e.target.closest('.mh-medal');
    if (!b || !root.contains(b) || matchMedia(WIDE).matches) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
  });
  let last = root.dataset.view;
  new MutationObserver(() => {
    const v = root.dataset.view;
    if (v === 'home') syncMedals(root);
    if (v === 'home' && last === 'learn') {
      const top = document.querySelector('#seo-static .mm-hero');
      if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
    }
    last = v;
  }).observe(root, { childList: true });
  matchMedia(WIDE).addEventListener('change', () => syncMedals(root));
  syncMedals(root);
}

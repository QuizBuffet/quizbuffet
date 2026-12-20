// Pull-out Saved tab on the LEFT edge, stacked under the Roadmaps tab (placeSideStack.js):
// a vertical label that opens a drawer with a link to every course saved on this device for
// offline use (name and size), "Manage saved courses" (/progress/#saved-courses) and a line that
// they work with no connection, then My starred (savedTabStarsHtml). Shown only while at least
// one course is saved or one question starred; redrawn live on the qb-saved-change event
// (saveCourse.js, removeCourse.js), qb-starred-change (toggleStar.js) and when the tab comes back into
// view (a course saved or removed in another tab). Same mechanics as renderRoadmapTab: hover,
// tap, click or keyboard focus opens it; a tap outside, Escape, the close button, or the pointer
// or focus leaving tucks it back; no automatic peek. Loaded by a literal import() from app.js's
// idle callback, so the offline core crawl keeps it on the device. Event: saved_tab_click.
import { trackEvent } from '../../analytics/trackEvent.js';
import { savedTabCss } from './savedTabCss.js';
import { drawSavedTab } from './drawSavedTab.js';
import { syncSavedTab } from './syncSavedTab.js';
import { placeSideStack } from './placeSideStack.js';
import { onStarLinkClick } from '../starred/onStarLinkClick.js';

export async function renderSavedTab() {
  let root = document.getElementById('saved-tab');
  if (root) { await drawSavedTab(root); return; } // language change: redraw, keep the state
  const style = document.createElement('style');
  style.textContent = savedTabCss();
  document.head.appendChild(style);

  root = document.createElement('aside');
  root.id = 'saved-tab';
  root.hidden = true;
  document.body.appendChild(root);

  let pinned = false; // opened by a tap or click: stays until closed on purpose
  let leaveTimer = 0;
  let quiet = false; // focus is being handed back to the label after a close: do not reopen
  const isOpen = () => root.classList.contains('svt-open');
  const setOpen = open => {
    clearTimeout(leaveTimer);
    if (!open) pinned = false;
    root.classList.toggle('svt-open', open);
    root.querySelector('.svt-label')?.setAttribute('aria-expanded', String(open));
    root.querySelector('.svt-panel')?.toggleAttribute('inert', !open);
  };
  const tuck = refocus => {
    setOpen(false);
    if (!refocus) return;
    quiet = true;
    root.querySelector('.svt-label')?.focus({ preventScroll: true });
    quiet = false;
  };

  root.addEventListener('click', e => {
    const star = onStarLinkClick(e); // My starred links: set the session they play first
    if (star) {
      const test = e.target.closest('[data-star-test]')?.dataset.starTest;
      trackEvent('saved_tab_click', { cert: 'starred', link: star, ...(test ? { test } : {}) });
      setOpen(false);
      return;
    }
    const link = e.target.closest('[data-cert]');
    if (link) { trackEvent('saved_tab_click', { cert: link.dataset.cert }); setOpen(false); return; }
    if (e.target.closest('.svt-close')) { tuck(true); return; }
    if (!e.target.closest('.svt-label')) return;
    if (isOpen() && pinned) setOpen(false);
    else { setOpen(true); pinned = true; }
  });
  // Mouse only: a touch has no hover, its tap is handled by the click above.
  root.addEventListener('pointerover', e => {
    if (e.pointerType === 'mouse' && e.target.closest('.svt-slide')) setOpen(true);
  });
  root.addEventListener('pointerout', e => {
    if (e.pointerType !== 'mouse' || pinned || e.relatedTarget?.closest?.('.svt-slide')) return;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => { if (!pinned && !root.contains(document.activeElement)) setOpen(false); }, 350);
  });
  root.addEventListener('focusin', () => { if (!quiet && root.querySelector(':focus-visible')) setOpen(true); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget) && !pinned) setOpen(false); });
  document.addEventListener('pointerdown', e => { if (isOpen() && !root.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) tuck(root.contains(document.activeElement));
  });

  const redraw = () => drawSavedTab(root);
  addEventListener('qb-saved-change', redraw);
  addEventListener('qb-starred-change', redraw);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') redraw(); });
  addEventListener('resize', placeSideStack, { passive: true });
  document.fonts?.ready.then(placeSideStack);
  // Re-check on every route change (app.js sets body[data-page]), when the consent banner closes,
  // and when the Roadmaps tab shows or hides (it is hidden on /roadmap/ pages).
  new MutationObserver(() => { syncSavedTab(); if (root.hidden && isOpen()) setOpen(false); })
    .observe(document.body, { attributes: true, attributeFilter: ['data-page'], childList: true });
  const road = document.getElementById('roadmap-tab');
  if (road) new MutationObserver(placeSideStack).observe(road, { attributes: true, attributeFilter: ['hidden'] });
  await redraw();
}

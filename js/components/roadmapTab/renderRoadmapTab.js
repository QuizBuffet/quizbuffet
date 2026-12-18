// Pull-out Roadmaps tab on the LEFT edge (the "More from us" tab owns the right edge): a
// vertical label that opens a drawer with a link to every /roadmap/<path>/ page and to the hub.
// Same mechanics as renderPromoTab: hover, tap, click or keyboard focus opens it; a tap
// outside, Escape, the close button, or the pointer or focus leaving tucks it back. No
// automatic peek. Rendered from app.js's idle callback, hidden by syncRoadmapTab.js. The only
// analytics event is roadmap_click, on a link click.
import { trackEvent } from '../../analytics/trackEvent.js';
import { roadmapTabHtml } from './roadmapTabHtml.js';
import { roadmapTabCss } from './roadmapTabCss.js';
import { syncRoadmapTab } from './syncRoadmapTab.js';

export function renderRoadmapTab() {
  let root = document.getElementById('roadmap-tab');
  if (root) {
    // Already on the page: redraw the text (the UI language may have changed), keep the state.
    root.innerHTML = roadmapTabHtml(root.classList.contains('rmt-open'));
    syncRoadmapTab();
    return;
  }
  const style = document.createElement('style');
  style.textContent = roadmapTabCss();
  document.head.appendChild(style);

  root = document.createElement('aside');
  root.id = 'roadmap-tab';
  root.innerHTML = roadmapTabHtml(false);
  document.body.appendChild(root);

  let pinned = false; // opened by a tap or click: stays until closed on purpose
  let leaveTimer = 0;
  let quiet = false; // focus is being handed back to the label after a close: do not reopen
  const isOpen = () => root.classList.contains('rmt-open');
  const setOpen = open => {
    clearTimeout(leaveTimer);
    if (!open) pinned = false;
    root.classList.toggle('rmt-open', open);
    root.querySelector('.rmt-label').setAttribute('aria-expanded', String(open));
    root.querySelector('.rmt-panel').toggleAttribute('inert', !open);
  };
  const tuck = refocus => {
    setOpen(false);
    if (!refocus) return;
    quiet = true;
    root.querySelector('.rmt-label').focus({ preventScroll: true });
    quiet = false;
  };

  root.addEventListener('click', e => {
    const link = e.target.closest('[data-path]');
    if (link) { trackEvent('roadmap_click', { path: link.dataset.path }); return; }
    if (e.target.closest('.rmt-close')) { tuck(true); return; }
    if (!e.target.closest('.rmt-label')) return;
    if (isOpen() && pinned) setOpen(false);
    else { setOpen(true); pinned = true; }
  });
  // Mouse only: a touch has no hover, its tap is handled by the click above.
  root.addEventListener('pointerover', e => {
    if (e.pointerType === 'mouse' && e.target.closest('.rmt-slide')) setOpen(true);
  });
  root.addEventListener('pointerout', e => {
    if (e.pointerType !== 'mouse' || pinned || e.relatedTarget?.closest?.('.rmt-slide')) return;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => { if (!pinned && !root.contains(document.activeElement)) setOpen(false); }, 350);
  });
  root.addEventListener('focusin', () => { if (!quiet && root.querySelector(':focus-visible')) setOpen(true); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget) && !pinned) setOpen(false); });
  document.addEventListener('pointerdown', e => { if (isOpen() && !root.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) tuck(root.contains(document.activeElement));
  });

  // Re-check on every route change (app.js sets body[data-page]) and when the consent banner closes.
  new MutationObserver(() => { syncRoadmapTab(); if (root.hidden && isOpen()) setOpen(false); })
    .observe(document.body, { attributes: true, attributeFilter: ['data-page'], childList: true });
  syncRoadmapTab();
}

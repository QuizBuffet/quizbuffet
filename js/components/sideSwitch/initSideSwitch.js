import { trackEvent } from '../../analytics/trackEvent.js';
import { reducedMotion } from '../../utils/reducedMotion.js';
import { onOtherSide } from './onOtherSide.js';
import { setSide } from './setSide.js';
import { swallow } from './swallow.js';
import { unswallow } from './unswallow.js';
import { emerge } from './emerge.js';

let started = false;

// Wires every [data-side-to] link (nav switch, hub back link): sends side_switched, remembers the
// side, and (unless reduced motion is on) opens a black hole that swallows the page section by
// section before going to the other side, where the next page is built back out of a hole.
export function initSideSwitch() {
  if (started) return;
  started = true;
  if (onOtherSide()) setSide('other');
  addEventListener('pageshow', unswallow);
  try {
    if (sessionStorage.getItem('qb_side_flip') && !reducedMotion()) requestAnimationFrame(emerge);
    sessionStorage.removeItem('qb_side_flip');
  } catch {}
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-side-to]');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const to = a.dataset.sideTo;
    trackEvent('side_switched', { to });
    setSide(to);
    if (reducedMotion() || document.documentElement.classList.contains('side-bh-out')) return;
    e.preventDefault();
    e.stopPropagation();
    try { sessionStorage.setItem('qb_side_flip', '1'); } catch {}
    swallow().then(() => location.assign(a.href));
  }, true);
}

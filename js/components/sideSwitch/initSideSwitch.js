import { trackEvent } from '../../analytics/trackEvent.js';
import { reducedMotion } from '../../utils/reducedMotion.js';
import { onOtherSide } from './onOtherSide.js';
import { setSide } from './setSide.js';
import { swallow } from './swallow.js';
import { swallowIris } from './swallowIris.js';
import { swallowDrain } from './swallowDrain.js';
import { transitionStyle } from './transitionStyle.js';
import { unswallow } from './unswallow.js';

let started = false;

// Wires every [data-side-to] link (nav switch, hub back link): sends side_switched, remembers the
// side, and (unless reduced motion is on) opens a black hole that swallows the page section by
// section before going to the other side, where the next page is built back out of a hole.
export function initSideSwitch() {
  if (started) return;
  started = true;
  if (onOtherSide()) setSide('other');
  transitionStyle();
  addEventListener('pageshow', unswallow);
  // Arriving is started by the page head (emerge.js); a flag it never consumed is dropped here.
  try { if (!window.__qbEmerged) sessionStorage.removeItem('qb_side_flip'); } catch {}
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
    const pre = document.createElement('link');
    pre.rel = 'prefetch';
    pre.href = a.href;
    document.head.appendChild(pre);
    const style = transitionStyle();
    const leave = style === 'iris' ? swallowIris() : style === 'drain' ? swallowDrain(a) : swallow();
    leave.then(() => location.assign(a.href));
  }, true);
}

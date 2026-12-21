// After a party screen is redrawn: rows whose rank changed slide from their old place (FLIP with
// the Web Animations API), and a score that went up counts up from the old number and bumps.
// Nothing moves with prefers-reduced-motion. The game frame zooms its content (--gs-k), so the
// measured distance is divided by that zoom before it becomes a transform (the card table sets
// no zoom, --gs-k 1 on its .pt-box).
import { fmtNum } from '../../../i18n/fmtNum.js';
import { reducedMotion } from '../../../utils/reducedMotion.js';

export function animatePartyRows(root, snap) {
  if (!snap.size || reducedMotion()) return;
  const k = parseFloat(getComputedStyle(root).getPropertyValue('--gs-k')) || 1;
  root.querySelectorAll('.party-player[data-pid]').forEach(li => {
    const old = snap.get(li.dataset.pid);
    if (!old) return;
    const dy = (old.top - li.getBoundingClientRect().top) / k;
    if (Math.abs(dy) > 2) li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
    const box = li.querySelector('.party-pscore');
    const num = li.querySelector('.party-pnum');
    const to = Number(box?.dataset.score || 0);
    if (!num || to <= old.score) return;
    const start = performance.now();
    const from = old.score;
    num.textContent = fmtNum(from);
    const step = now => {
      const p = Math.min(1, (now - start) / 750);
      num.textContent = fmtNum(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
      if (p < 1 && num.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    box.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 600, delay: 250, easing: 'ease-out' });
  });
}

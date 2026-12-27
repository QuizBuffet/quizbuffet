// A one-shot spark rising from the cursor of the typing box (decorative, removed when its
// animation ends). Skipped with reduced motion.
import { reducedMotion } from '../../utils/reducedMotion.js';

export function sparkAt(root, cur, heat) {
  if (reducedMotion()) return;
  const box = root.querySelector('#typ-box');
  const text = root.querySelector('#typ-text');
  const el = document.createElement('span');
  el.className = `typ-spark typ-spark${heat}`;
  el.setAttribute('aria-hidden', 'true');
  el.style.left = `${cur.offsetLeft + text.offsetLeft + 4}px`;
  el.style.top = `${cur.offsetTop + text.offsetTop - text.scrollTop}px`;
  el.style.setProperty('--typ-dx', `${Math.round(Math.random() * 28 - 14)}px`);
  el.addEventListener('animationend', () => el.remove());
  box.appendChild(el);
}

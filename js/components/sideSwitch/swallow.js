// The black hole: a glowing hole opens at (x, y) on screen, the whole page spirals into it and
// the hole grows until the screen is black. Resolves when the screen is dark. Callers skip it
// under reduced motion. The hole sits on <html>, outside the body that it swallows.
export const SWALLOW_MS = 1050;

export function swallow(x, y) {
  const html = document.documentElement;
  html.style.setProperty('--bh-x', `${x}px`);
  html.style.setProperty('--bh-y', `${y}px`);
  html.style.setProperty('--bh-ox', `${x + scrollX}px`);
  html.style.setProperty('--bh-oy', `${y + scrollY}px`);
  const hole = document.createElement('div');
  hole.className = 'bh-hole';
  hole.setAttribute('aria-hidden', 'true');
  html.appendChild(hole);
  html.classList.add('side-bh-out');
  return new Promise(done => setTimeout(done, SWALLOW_MS));
}

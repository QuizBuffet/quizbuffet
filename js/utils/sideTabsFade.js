// Fades the side pull tabs (Roadmaps and Saved courses on the left, "More from us" on the right) once the page
// has been still for a while, so they do not sit over the text being read: html.side-dim goes on
// 6 s after the last scroll (and 6 s after this starts, if nobody scrolls), and every scroll takes
// it off again and restarts the clock. The CSS ("Side tabs fade" in css/style.css) takes them to
// 15% opacity, never touching pointer-events, so they stay clickable and focusable, and keeps
// them at full opacity on hover, keyboard focus or while a drawer is open. One passive listener
// for every tab, started once from js/app.js.
const HOLD_MS = 6000;

export function sideTabsFade() {
  if (window.__qbSideFade) return;
  window.__qbSideFade = true;
  const html = document.documentElement;
  let timer = 0;
  const wake = () => {
    if (html.classList.contains('side-dim')) html.classList.remove('side-dim');
    clearTimeout(timer);
    timer = setTimeout(() => html.classList.add('side-dim'), HOLD_MS);
  };
  addEventListener('scroll', wake, { passive: true });
  wake();
}

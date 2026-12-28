// While the first screen's own search box is on screen, the bottom search pill steps aside
// (owner 2026-12-28: it covered the last Popular tiles on phones). html.hf-on hides it by CSS;
// it comes back once the box scrolls away, and when the page leaves the home route.
export function bindBarAside() {
  const box = document.getElementById('hero-search-form');
  const root = document.documentElement;
  if (!box || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(([e]) => {
    if (!box.isConnected) { io.disconnect(); root.classList.remove('hf-on'); return; }
    root.classList.toggle('hf-on', e.isIntersecting);
  });
  io.observe(box);
  const app = document.getElementById('app') || document.body;
  const mo = new MutationObserver(() => {
    if (box.isConnected) return;
    io.disconnect(); mo.disconnect(); root.classList.remove('hf-on');
  });
  mo.observe(app, { childList: true });
}

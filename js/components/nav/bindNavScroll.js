// The nav links sit in one row beside the logo and scroll sideways on narrow screens.
// Brings the current page's link into view at once (no animation, so reduced motion is
// respected), keeps a keyboard-focused link fully visible, and marks which edges hide more links
// (nav-more-l / nav-more-r) for the CSS edge fade.
export function bindNavScroll(menu) {
  if (!menu) return;
  const edges = () => {
    const max = menu.scrollWidth - menu.clientWidth;
    menu.classList.toggle('nav-more-l', max > 1 && menu.scrollLeft > 1);
    menu.classList.toggle('nav-more-r', max > 1 && menu.scrollLeft < max - 1);
  };
  // Only the row's own scrollLeft moves, so the page never jumps.
  const show = (el) => {
    if (!el || el === menu) return;
    const a = el.offsetLeft, b = a + el.offsetWidth;
    if (a < menu.scrollLeft + 4) menu.scrollLeft = a - 8;
    else if (b > menu.scrollLeft + menu.clientWidth - 4) menu.scrollLeft = b - menu.clientWidth + 8;
  };
  const reveal = () => { show(menu.querySelector('a.active')); edges(); };
  reveal();
  // Web fonts change the link widths after first paint.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reveal);
  // Keyboard focus: bring the whole pill (and its focus ring) into view.
  menu.addEventListener('focusin', (e) => show(e.target.closest('.nav-menu > *')));
  menu.addEventListener('scroll', edges, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(edges).observe(menu);
  else window.addEventListener('resize', edges);
}

// Calls onShow(el) once for each element, the first time it scrolls into view.
export function revealOnView(els, onShow) {
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      onShow(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

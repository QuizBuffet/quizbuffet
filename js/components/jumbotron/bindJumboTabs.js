// On phones the jumbotron tabs are one row that scrolls sideways (css/style.css). Marks which
// edges hide more tabs (jb-more-l / jb-more-r) for the CSS edge fade, on scroll, resize and once
// the web fonts have changed the tab widths. initJumbotron's show() scrolls the selected tab into
// view; only the row's own scrollLeft moves, never the page.
export function bindJumboTabs(list) {
  const edges = () => {
    const max = list.scrollWidth - list.clientWidth;
    list.classList.toggle('jb-more-l', max > 1 && list.scrollLeft > 1);
    list.classList.toggle('jb-more-r', max > 1 && list.scrollLeft < max - 1);
  };
  edges();
  list.addEventListener('scroll', edges, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(edges).observe(list);
  else addEventListener('resize', edges);
  document.fonts?.ready.then(edges);
  return edges;
}

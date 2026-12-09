// Home search results used to render far below the box, so typing looked like it did nothing.
// While a filter is active this folds the sections in between and brings the box to the top.
export function searchHome(filter, render) {
  const home = document.querySelector('.container-home');
  const on = !!filter.trim();
  const was = home && home.classList.contains('is-searching');
  if (home) home.classList.toggle('is-searching', on);
  render(filter);
  if (!on || was) return;
  const form = document.getElementById('hero-search-form');
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (form) form.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
}

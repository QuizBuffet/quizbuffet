import { getHomeCats } from './getHomeCats.js';

// Which of "Collapse all" and "Expand all" apply: every home section id (live and coming soon,
// kept on #hcat-bar by syncArrangeBar) against the stored collapsed list.
export function foldState() {
  const bar = document.getElementById('hcat-bar');
  const ids = (bar && bar._ids) || [];
  const shut = new Set(getHomeCats().collapsed);
  const closed = ids.filter(id => shut.has(id)).length;
  return { ids, anyOpen: closed < ids.length, anyClosed: closed > 0 };
}

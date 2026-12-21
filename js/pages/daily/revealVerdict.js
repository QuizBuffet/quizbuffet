// Right after Check: when the verdict sits below the fold of the column that scrolls (the main
// column on wide screens, the whole story on phones), scrolls that column just enough to show it,
// keeping as much of the marked boxes in view as fits. Only that column moves, never the page.
export function revealVerdict(root) {
  const v = root.querySelector('.dbf-verdict');
  const sc = [...root.querySelectorAll('.dbf-flow, .dbf-main')].find(el => getComputedStyle(el).overflowY === 'auto' && el.scrollHeight > el.clientHeight);
  if (!v || !sc) return;
  const box = sc.getBoundingClientRect();
  const r = v.getBoundingClientRect();
  const why = v.parentElement.querySelector('.dbf-why');
  const want = (why ? why.getBoundingClientRect().bottom : r.bottom) - box.bottom + 8;
  if (want > 0) sc.scrollTop += Math.min(want, r.top - box.top);
}

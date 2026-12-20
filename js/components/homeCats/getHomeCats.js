// Reads the visitor's home list choices: { collapsed: ['live:Cloud', 'soon:Healthcare'], order: { Cloud: 1 } }.
// Nothing stored (or anything unreadable) gives the default: every section open, default order.
export function getHomeCats() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem('qb_home_cats')); } catch {}
  const collapsed = Array.isArray(raw && raw.collapsed) ? raw.collapsed.filter(x => typeof x === 'string') : [];
  const order = {};
  const src = raw && raw.order && typeof raw.order === 'object' ? raw.order : {};
  for (const [cat, n] of Object.entries(src)) if (Number.isInteger(n) && n > 0) order[cat] = n;
  return { collapsed, order };
}

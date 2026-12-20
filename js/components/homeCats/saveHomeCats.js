// Stores the home list choices in qb_home_cats (kept through the 90-day inactivity reset);
// the key is removed when nothing differs from the default.
export function saveHomeCats({ collapsed, order }) {
  try {
    if (!collapsed.length && !Object.keys(order).length) localStorage.removeItem('qb_home_cats');
    else localStorage.setItem('qb_home_cats', JSON.stringify({ collapsed, order }));
  } catch {}
}

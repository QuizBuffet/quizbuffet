// The hub's subject filter: shows the room of one subject (or every room), marks the pressed chip
// and says how many skills are shown in the live line.
import { t } from '../../i18n/t.js';

export function filterSkills(root, group) {
  let shown = 0; let total = 0;
  for (const room of root.querySelectorAll('.os-room')) {
    const n = room.querySelectorAll('.os-room-list > li').length;
    const on = group === 'all' || room.dataset.group === group;
    room.hidden = !on;
    total += n;
    if (on) shown += n;
  }
  for (const b of root.querySelectorAll('.os-filter button')) b.setAttribute('aria-pressed', String(b.dataset.group === group));
  root.querySelector('.os-filter-live').textContent = t('os.showing', { count: shown, n: shown, total });
}

// The hub's subject filter: shows the skill cards of one subject (or All), marks the pressed chip
// and says how many are shown in the live line.
import { t } from '../../i18n/t.js';

export function filterSkills(root, group) {
  const cards = [...root.querySelectorAll('.os-all-list > li')];
  let shown = 0;
  for (const li of cards) {
    const on = group === 'all' || li.dataset.group === group;
    li.hidden = !on;
    if (on) shown++;
  }
  for (const b of root.querySelectorAll('.os-filter button')) b.setAttribute('aria-pressed', String(b.dataset.group === group));
  root.querySelector('.os-filter-live').textContent = t('os.showing', { count: shown, n: shown, total: cards.length });
}

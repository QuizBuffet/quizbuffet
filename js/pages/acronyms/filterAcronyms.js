// Shows the entries whose acronym or meaning contains the typed text (accents and case ignored),
// hides letter groups left empty, and updates the "Showing N of M" line and the no-match note.
import { foldText } from './foldText.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function filterAcronyms(rows, query) {
  const q = foldText(query);
  let shown = 0;
  for (const r of rows) {
    const hit = !q || r.text.includes(q);
    r.el.hidden = !hit;
    if (hit) shown++;
  }
  document.querySelectorAll('#acro-list .acro-group').forEach(g => {
    g.hidden = !g.querySelector('dl > div:not([hidden])');
  });
  document.getElementById('acro-count').textContent = t('acro.count', { shown: fmtNum(shown), total: fmtNum(rows.length) });
  document.getElementById('acro-none').hidden = shown > 0;
}

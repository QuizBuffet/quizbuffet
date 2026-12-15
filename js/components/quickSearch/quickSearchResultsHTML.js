// Result rows for the bottom quick-search sheet: live certs (and the exams with their own section,
// see extraExams.js) matching the query, best first
// (name starts with the query, then alphabetical), at most 8.
import { certifications } from '../../data/certifications/index.js';
import { EXTRA_EXAMS } from '../../data/certifications/extraExams.js';
import { certMatches } from '../../utils/certMatches.js';
import { flagHTML } from '../flag/flagHTML.js';
import { t } from '../../i18n/t.js';

const MAX = 8;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function quickSearchResultsHTML(query) {
  const f = query.trim().toLowerCase();
  if (!f) return '';
  const hits = [...certifications, ...EXTRA_EXAMS].filter(c => certMatches(c, f)).sort((a, b) => {
    const as = a.name.toLowerCase().startsWith(f) || (a.code || '').toLowerCase().startsWith(f);
    const bs = b.name.toLowerCase().startsWith(f) || (b.code || '').toLowerCase().startsWith(f);
    return as === bs ? a.name.localeCompare(b.name) : (as ? -1 : 1);
  }).slice(0, MAX);
  if (!hits.length) return `<p class="qs-empty">${t('search.none')}</p>`;
  return `<ul class="qs-list" role="listbox" aria-label="${t('search.results')}">${hits.map((c, i) => `
    <li role="option" aria-selected="${i === 0}"><a class="qs-hit${i === 0 ? ' qs-active' : ''}" href="${c.href || `/${c.slug}/`}">
      <span class="qs-hit-name">${flagHTML(c.country)}${esc(c.name)}</span>
      <span class="qs-hit-code">${esc(c.code === c.name ? c.vendor || '' : c.code || '')}</span>
    </a></li>`).join('')}
  </ul>`;
}

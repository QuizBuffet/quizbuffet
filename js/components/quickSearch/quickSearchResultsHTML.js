// Result rows for the bottom quick-search sheet: live certs (and the exams with their own section,
// see extraExams.js) matching the query, best first (js/utils/search/rankCerts.js: forgives
// spacing, "+"/"plus", aliases and small typos), at most 8.
import { certifications } from '../../data/certifications/index.js';
import { EXTRA_EXAMS } from '../../data/certifications/extraExams.js';
import { rankCerts } from '../../utils/search/rankCerts.js';
import { flagHTML } from '../flag/flagHTML.js';
import { t } from '../../i18n/t.js';

const MAX = 8;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function quickSearchResultsHTML(query) {
  const f = query.trim();
  if (!f) return '';
  const hits = rankCerts([...certifications, ...EXTRA_EXAMS], f).slice(0, MAX);
  if (!hits.length) return `<p class="qs-empty">${t('search.none')}</p>`;
  return `<ul class="qs-list" role="listbox" aria-label="${t('search.results')}">${hits.map((c, i) => `
    <li role="option" aria-selected="${i === 0}"><a class="qs-hit${i === 0 ? ' qs-active' : ''}" href="${c.href || `/${c.slug}/`}">
      <span class="qs-hit-name">${flagHTML(c.country)}${esc(c.name)}</span>
      <span class="qs-hit-code">${esc(c.code === c.name ? c.vendor || '' : c.code || '')}</span>
    </a></li>`).join('')}
  </ul>`;
}

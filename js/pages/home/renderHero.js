// Home first screen (js/components/homeFirst/, drawn by the home shell through homeFirstNow): wires it. Typing filters the tiles live: the ten Popular tests when the
// box is empty, else the ten best matches among every live test (same ranking as the quick search).
// Enter runs the full search (onSearch: the All certifications list filtered, sections folded).
import { certifications } from '../../data/certifications/index.js';
import { loadCounts } from '../../data/counts/loadCounts.js';
import { EXTRA_EXAMS } from '../../data/certifications/extraExams.js';
import { rankCerts } from '../../utils/search/rankCerts.js';
import { POPULAR_TESTS } from '../../data/popularTests.js';
import { bindBarAside } from '../../components/homeFirst/bindBarAside.js';
import { popularTilesHtml } from '../../components/homeFirst/popularTilesHtml.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const popular = () => POPULAR_TESTS.map(x => ({ href: `/${x.slug}/`, name: x.name }));

export function renderHero(comingSoon, onSearch) {
  const el = document.getElementById('hero');
  if (!el) return;

  const input = document.getElementById('domain-search');
  const form = document.getElementById('hero-search-form');
  bindBarAside();
  const tiles = document.getElementById('hf-tiles');
  const head = document.getElementById('hf-h');
  const none = document.getElementById('hf-none');
  let full = false;
  const showTiles = q => {
    const list = q.trim()
      ? rankCerts([...certifications, ...EXTRA_EXAMS], q).slice(0, 10).map(c => ({ href: c.href || `/${c.slug}/`, name: c.name }))
      : popular();
    tiles.innerHTML = popularTilesHtml(list);
    head.textContent = t(q.trim() ? 'home.first.matches' : 'home.first.popular');
    none.hidden = list.length > 0;
  };
  if (input) input.addEventListener('input', e => {
    showTiles(e.target.value);
    if (full && !e.target.value.trim()) { full = false; onSearch(''); }
  });
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    full = !!input.value.trim();
    onSearch(input.value);
  });
  if (input && input.value) showTiles(input.value);

  // Numbers from counts.json; the static (or cached) ones stay if the fetch fails.
  loadCounts().then(c => {
    if (!c) return;
    const qEl = el.querySelector('[data-stat="questions"]');
    const cEl = el.querySelector('[data-stat="certs"]');
    const all = el.querySelector('.hf-all');
    if (qEl) qEl.textContent = fmtNum(c.total || 0);
    if (cEl) cEl.textContent = String(c.liveCerts || 0);
    if (all && c.liveCerts) all.firstChild.textContent = t('home.first.seeAll', { count: c.liveCerts, n: fmtNum(c.liveCerts) });
    try {
      sessionStorage.setItem('qb_meta_total_questions', String(c.total || 0));
      sessionStorage.setItem('qb_meta_live_certs', String(c.liveCerts || 0));
    } catch {}
  });
}

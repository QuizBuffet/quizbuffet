// The tiles of the home first screen: one big link per test ({ href, name }). The visible text is
// the short name; the accessible name adds "practice test", like the old Most practiced links.
import { t } from '../../i18n/t.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function popularTilesHtml(tests) {
  return tests.map(x => `
              <li><a class="hf-tile" href="${esc(x.href)}" aria-label="${esc(t('home.first.tileAria', { name: x.name }))}"><span class="hf-tile-name">${esc(x.name)}</span><span class="hf-tile-arrow" aria-hidden="true">→</span></a></li>`).join('');
}

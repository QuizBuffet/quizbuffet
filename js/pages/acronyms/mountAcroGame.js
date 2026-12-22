// The cert page's acronym match game, drawn from this page's own list the first time
// "Play the acronym match game" is opened (no extra download). The drill writes its items as HTML,
// so they are escaped here.
import { renderMatchDrill } from '../../components/matchDrill/renderMatchDrill.js';
import { t } from '../../i18n/t.js';

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function mountAcroGame(box, items) {
  box.addEventListener('toggle', () => {
    if (!box.open || box.dataset.ready) return;
    box.dataset.ready = '1';
    renderMatchDrill({ mountId: 'acro-drill', heading: t('drill.acronymTitle'), head: hint => hint, items: items.map(x => ({ a: esc(x.a), d: esc(x.d) })), hintNoun: 'acronym', soundProfile: 'acronym' });
  });
}

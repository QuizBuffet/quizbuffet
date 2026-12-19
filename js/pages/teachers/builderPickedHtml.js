// The questions picked so far, in quiz order, each with Remove. Tests are named when the quiz mixes them.
import { esc } from '../class/esc.js';
import { t } from '../../i18n/t.js';

export function builderPickedHtml(picked) {
  const multi = new Set(picked.map(p => p.slug)).size > 1;
  return picked.map((p, i) => `<li><span class="tch-meta">${multi ? `${esc(p.cert)}. ` : ''}#${p.id}.</span> ${esc(p.text.length > 120 ? `${p.text.slice(0, 120)}...` : p.text)}
    <button type="button" class="tch-x" data-rm="${i}" aria-label="${esc(t('teach.removeAria', { n: i + 1 }))}">${t('teach.remove')}</button></li>`).join('');
}

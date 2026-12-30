// The map of a question as inline SVG: one path per shape (data-id), classed by what the round asks
// (mp-a asked, mp-o drawn only) and, once answered, the right shape (mp-ok) and a wrong tap (mp-no);
// in Name it the highlighted country is mp-t. A group on top holds the tap circles (drawRings).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function mapSvgHtml(run, ids) {
  const q = run.qs[run.i], got = run.got[run.i];
  const cls = s => {
    if (run.mode === 'name') return s.id === q.id ? 'mp-t' : 'mp-o';
    if (got != null && s.id === q.id) return 'mp-ok';
    if (got != null && s.id === got) return 'mp-no';
    return ids.has(s.id) ? 'mp-a' : 'mp-o';
  };
  const paths = run.map.shapes.map(s => `<path class="${cls(s)}" data-id="${s.id}" d="${s.d}"/>`).join('');
  return `<svg class="mp-map" role="img" aria-label="${esc(t('mp.mapLabel'))}" viewBox="0 0 ${run.map.w} ${run.map.h}"><g class="mp-shapes">${paths}</g><g class="mp-rings"></g></svg>`;
}

// Draws one SVG path per "leads to" link (data-next on each .rm-node) into the chart's
// .rm-lines layer. Paths use pathLength="1" so CSS can draw them with stroke-dashoffset.
import { connectorPath } from './connectorPath.js';

const MARKER = id => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path class="${id}" d="M0 0L10 5L0 10z"/></marker>`;

export function drawConnectors(chart) {
  const svg = chart.querySelector('.rm-lines');
  if (!svg) return;
  const box = { width: chart.offsetWidth, height: chart.offsetHeight };
  // Offsets, not getBoundingClientRect: the reveal motion moves cards with transforms, and the
  // connectors must point at where each card settles.
  const rectOf = el => {
    const card = el.querySelector('.rm-card');
    let left = 0, top = 0;
    for (let n = card; n && n !== chart; n = n.offsetParent) { left += n.offsetLeft; top += n.offsetTop; }
    const w = card.offsetWidth, h = card.offsetHeight;
    return { left, top, right: left + w, bottom: top + h, cx: left + w / 2, cy: top + h / 2 };
  };
  const nodes = new Map([...chart.querySelectorAll('.rm-node')].map(n => [n.dataset.slug, n]));
  let paths = '', k = 0;
  for (const [from, el] of nodes) {
    for (const to of (el.dataset.next || '').split(' ').filter(Boolean)) {
      const target = nodes.get(to);
      if (!target) continue;
      paths += `<path class="rm-line" pathLength="1" data-from="${from}" data-to="${to}" style="--d:${(0.2 + (k++ % 6) * 0.06).toFixed(2)}s" d="${connectorPath(rectOf(el), rectOf(target))}"/>`;
    }
  }
  svg.setAttribute('viewBox', `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
  svg.innerHTML = `<defs>${MARKER('rm-arrow')}${MARKER('rm-arrow-hot')}</defs>${paths}`;
}

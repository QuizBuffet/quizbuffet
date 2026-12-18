// Wires one roadmap chart: connectors (redrawn when its size changes), progress rings,
// highlight, and, when motion is allowed, the row-by-row reveal as it scrolls into view.
import { drawConnectors } from './drawConnectors.js';
import { markLines } from './markLines.js';
import { renderNodeProgress } from './renderNodeProgress.js';
import { bindHighlight } from './bindHighlight.js';
import { revealOnView } from './revealOnView.js';

export function setupChart(chart, motion) {
  const levels = [...chart.querySelectorAll('.rm-level')];
  if (motion) chart.classList.add('rm-anim');
  else levels.forEach(level => level.classList.add('rm-in'));
  const redraw = () => { drawConnectors(chart); markLines(chart); };
  redraw();
  renderNodeProgress(chart);
  bindHighlight(chart);
  if ('ResizeObserver' in window) {
    let w = chart.offsetWidth;
    new ResizeObserver(() => { if (chart.offsetWidth !== w) { w = chart.offsetWidth; redraw(); } }).observe(chart);
  }
  if (!motion) return;
  revealOnView(levels, level => {
    level.classList.add('rm-in');
    chart.classList.add('rm-grown');
    markLines(chart);
  });
}

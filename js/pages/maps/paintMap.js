// Puts the run's view on the map (viewBox in the stage's shape) and redraws the tap circles for the
// new scale.
import { viewBox } from './viewBox.js';
import { drawRings } from './drawRings.js';

export function paintMap(svg, run, ringIds) {
  const r = svg.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const vb = viewBox(run.view, run.map, r.width / r.height);
  svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' '));
  drawRings(svg, run, ringIds, r.width / vb[2]);
}

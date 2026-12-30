// The marks printed on the paper for an exercise, as SVG under the canvas: the square to fill
// (I), the five bands with darkest and lightest named (X), the measured height and width of the
// letter as corner ticks, with no outline (V, as Ruskin says: measure first, do not outline).
// The copying exercise (II) starts on blank paper.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

const r1 = v => Math.round(v * 10) / 10;

export function exFrameSvg(kind, side) {
  const a = r1(side * 0.1); const b = r1(side * 0.9); const wd = r1(side * 0.8);
  let body = '';
  if (kind === 'tone' || kind === 'bands') body = `<rect x="${a}" y="${a}" width="${wd}" height="${wd}" class="dr-frame"/>`;
  if (kind === 'bands') {
    for (let i = 1; i < 5; i++) { const x = r1(side * (0.1 + 0.16 * i)); body += `<line x1="${x}" x2="${x}" y1="${a}" y2="${b}" class="dr-div"/>`; }
    const fs = r1(Math.max(13, side * 0.035));
    body += `<text x="${a}" y="${r1(side * 0.965)}" class="dr-lab" style="font-size:${fs}px">${esc(t('dr.darkest'))}</text><text x="${b}" y="${r1(side * 0.965)}" class="dr-lab" text-anchor="end" style="font-size:${fs}px">${esc(t('dr.lightest'))}</text>`;
  }
  if (kind === 'letter') {
    const p = r1(side * 0.18); const q = r1(side * 0.82); const k = r1(side * 0.05);
    body = [[p, p, 1, 1], [q, p, -1, 1], [p, q, 1, -1], [q, q, -1, -1]].map(([x, y, sx, sy]) => `<path d="M${x} ${r1(y + sy * k)}V${y}H${r1(x + sx * k)}" class="dr-tick"/>`).join('');
  }
  return `<svg class="dr-guide" width="${side}" height="${side}" viewBox="0 0 ${side} ${side}" aria-hidden="true">${body}</svg>`;
}

// One figure as an SVG on a dark sky (data/sky/sky.json, coordinates already projected by the
// build): faint background stars, the stick lines, the figure's stars sized by magnitude. opts:
// tap (star mode: every figure star is a focusable button), mark ({ pick, right } star indexes
// after an answer), label (the name of the right star, drawn next to it).
import { t } from '../../i18n/t.js';
import { SKY } from '../../data/sky.js';
import { esc } from '../mentalMath/esc.js';

export function skySvg(f, opts = {}) {
  const { tap = false, mark = null, label = '' } = opts;
  const bg = f.bg.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="sky-bg"/>`).join('');
  const lines = f.l.map(([a, b]) => `<line x1="${f.s[a][0]}" y1="${f.s[a][1]}" x2="${f.s[b][0]}" y2="${f.s[b][1]}"/>`).join('');
  const stars = f.s.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="sky-st"/>`).join('');
  let marks = '';
  if (mark) {
    const ring = (i, cls) => `<circle cx="${f.s[i][0]}" cy="${f.s[i][1]}" r="${f.s[i][2] + 16}" class="${cls}"/>`;
    if (mark.pick !== mark.right && mark.pick != null) marks += ring(mark.pick, 'sky-ring-no');
    marks += ring(mark.right, 'sky-ring-ok');
    if (label) {
      const [x, y] = f.s[mark.right];
      const left = x > SKY.W - 260;
      marks += `<text x="${left ? x - 34 : x + 34}" y="${y < 60 ? y + 60 : y - 26}" text-anchor="${left ? 'end' : 'start'}" class="sky-lab">${esc(label)}</text>`;
    }
  }
  const hits = tap ? `<g class="sky-hits">${f.s.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="34" data-star="${i}" role="button" tabindex="0" aria-label="${esc(t('sky.starBtn', { n: i + 1 }))}"/>`).join('')}</g>` : '';
  return `<svg class="sky-svg${tap ? ' sky-tap' : ''}" viewBox="0 0 ${SKY.W} ${SKY.H}" role="img" aria-label="${esc(t('sky.figLabel'))}" preserveAspectRatio="xMidYMid meet"><rect width="${SKY.W}" height="${SKY.H}" class="sky-sky"/>${bg}<g class="sky-lines">${lines}</g>${stars}${marks}${hits}</svg>`;
}

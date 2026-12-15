// Share card (1200x630) for a cert whose metadata sets ogCard: 'stars-and-stripes'.
// Plain shapes only: a navy field, a band of red and white stripes, a block of white
// stars. No seal and no agency mark. build-seo.mjs passes the text; nothing visitor-facing
// is written here.
const NAVY = '#14275a';
const RED = '#b22234';
const FONT = 'font-family="Nunito, system-ui, sans-serif"';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function star(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * 0.382;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="#ffffff"/>`;
}

// titleLines: one or more lines already wrapped to fit at titleSize.
export function starsAndStripesOgSvg({ brand, titleLines, titleSize, sub, line, foot }) {
  const stripes = [0, 1, 2, 3, 4, 5, 6].map(i =>
    `<rect x="420" y="${i * 20}" width="780" height="20" fill="${i % 2 === 0 ? RED : '#ffffff'}"/>`).join('\n  ');
  const stars = [30, 70, 110].map((y, row) => {
    const n = row === 1 ? 5 : 6;
    const x0 = row === 1 ? 78 : 45;
    return Array.from({ length: n }, (_, i) => star(x0 + i * 66, y, 15)).join('');
  }).join('\n  ');
  const gap = Math.round(titleSize * 0.95);
  const titleY = titleLines.length > 1 ? 300 : 325;
  const title = titleLines.map((text, i) =>
    `<text x="60" y="${titleY + i * gap}" ${FONT} font-size="${titleSize}" fill="#ffffff" font-weight="700">${esc(text)}</text>`).join('\n  ');
  const subY = titleY + (titleLines.length - 1) * gap + 72;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  ${stripes}
  ${stars}
  <text x="60" y="215" ${FONT} font-size="44" fill="#ffffff" font-weight="600" opacity="0.85">${esc(brand)}</text>
  ${title}
  <text x="60" y="${subY}" ${FONT} font-size="44" fill="#ffffff" opacity="0.9">${esc(sub)}</text>
  <text x="60" y="525" ${FONT} font-size="40" fill="#ffffff" opacity="0.95" font-weight="600">${esc(line)}</text>
  <text x="60" y="572" ${FONT} font-size="28" fill="#ffffff" opacity="0.8">${esc(foot)}</text>
  <rect x="0" y="606" width="1200" height="8" fill="${RED}"/>
  <rect x="0" y="614" width="1200" height="8" fill="#ffffff"/>
  <rect x="0" y="622" width="1200" height="8" fill="${RED}"/>
</svg>`;
}

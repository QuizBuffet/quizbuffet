// The build's check of js/data/shorthand.js (scripts/build-shorthand.mjs throws on any problem).
// Returns a list of problems, empty when every form matches the 1916 plates as written down in
// SH.PLATE and the book's notes: lesson 1 consonants written forward (left to right) with T and D
// struck upward, lesson 2 written downward; each curve swells to its named side; each length
// (as a share of K) within 15% of the plate; and the write-it judge passes every form on its own
// drawing while telling it from the forms of its family (K from G, Ch from J and Sh...).
import { SH } from '../../data/shorthand.js';
import { samplePath } from './samplePath.js';
import { shapeOf } from './shapeOf.js';
import { judgeStroke } from './judgeStroke.js';
import { itemInfo } from './itemInfo.js';

const SIDE = { up: -1, right: -1, down: 1, left: 1 };
const DIR = { fwd: a => Math.abs(a) <= 15, up: a => a >= 20 && a <= 60, down: a => a >= -135 && a <= -100 };

function sizeOf(id) {
  const s = shapeOf(samplePath(SH.STROKES[id]));
  return SH.STROKES[id].kind === 'circle' ? s.w : s.chord;
}

export function checkStrokes() {
  const bad = [];
  const kSize = sizeOf('k');
  for (const [id, f] of Object.entries(SH.STROKES)) {
    const s = shapeOf(samplePath(f));
    if (f.dir && !DIR[f.dir](s.angle)) bad.push(`${id}: drawn at ${s.angle.toFixed(1)} degrees, not ${f.dir}`);
    if (f.kind === 'curve' && (Math.sign(s.dev) !== SIDE[f.bulge] || Math.abs(s.dev) < 0.08)) bad.push(`${id}: does not swell ${f.bulge}`);
    if (f.kind === 'line' && Math.abs(s.dev) > 0.001) bad.push(`${id}: a line that bends`);
    const plate = SH.PLATE[id];
    if (f.kind !== 'dot') {
      if (!plate) { bad.push(`${id}: no plate measurement`); continue; }
      const ratios = plate.map((px, i) => (px == null ? null : px / SH.PLATE.k[i])).filter(x => x != null);
      const want = ratios.reduce((a, b) => a + b, 0) / ratios.length;
      const got = sizeOf(id) / kSize;
      if (Math.abs(got / want - 1) > 0.15) bad.push(`${id}: ${got.toFixed(2)} K long, the plate says ${want.toFixed(2)}`);
    }
    const own = samplePath(f).map(p => ({ x: p.x * 100, y: p.y * 100 }));
    if (judgeStroke(own, 100, id) !== 'ok') bad.push(`${id}: the judge rejects its own form (${judgeStroke(own, 100, id)})`);
    for (const [o, g] of Object.entries(SH.STROKES)) {
      if (o === id || g.kind !== f.kind || (f.fam && g.fam !== f.fam && f.kind !== 'circle')) continue;
      const other = samplePath(g).map(p => ({ x: p.x * 100, y: p.y * 100 }));
      if (judgeStroke(other, 100, id) === 'ok') bad.push(`${id}: the judge takes ${o} for ${id}`);
    }
  }
  if (judgeStroke(samplePath(SH.STROKES.r).map(p => ({ x: p.x * 100, y: p.y * 100 })), 100, 'k') === 'ok') bad.push('k: the judge takes r for k');
  const seen = new Set();
  for (const u of SH.UNITS) for (const id of u.items) {
    if (seen.has(id)) bad.push(`${id}: in two lessons`);
    seen.add(id);
    const it = itemInfo(id);
    if (!it || !SH.STROKES[it.form]) bad.push(`${id}: unknown form`);
  }
  for (const id of Object.keys(SH.VOWELS)) if (!seen.has(`v:${id}`)) bad.push(`v:${id}: in no lesson`);
  for (const id of Object.keys(SH.BRIEFS)) if (!seen.has(`w:${id}`)) bad.push(`w:${id}: in no lesson`);
  for (const [id, f] of Object.entries(SH.STROKES)) if (f.fam && f.fam !== 'th' && !seen.has(id)) bad.push(`${id}: in no lesson`);
  return bad;
}

// The situations of the hub's "Is this rude?" warm-up slide: 12 sets of five (two rude, two fine,
// one it depends, mixed), short ones only and none about a death, picked from the game's own
// data/manners/scenarios.json in a repeatable order. Returns [[situation, answer, why], ...].
import fs from 'node:fs';
import path from 'node:path';
import { seededRandom } from '../../js/pages/daily/seededRandom.js';
import { seededShuffle } from '../../js/pages/daily/seededShuffle.js';

const SETS = 12;
const SAD = /\b(died|dead|death|funeral|griev\w*|grief|mourning|widow\w*|surgery|ill|sick|loss|lost (their|her|his))\b/i;

export function rudeWarmPool(ROOT) {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/manners/scenarios.json'), 'utf8'));
  const ok = list.filter(s => s.s.length <= 100 && s.why.length <= 95 && s.ch !== 'XXIV' && !SAD.test(`${s.s} ${s.why}`));
  const rand = seededRandom('os-rude-1');
  const by = a => seededShuffle(ok.filter(s => s.a === a), rand);
  const [r, f, d] = ['r', 'f', 'd'].map(by);
  if (r.length < SETS * 2 || f.length < SETS * 2 || d.length < SETS) throw new Error('rude warm-up: too few short situations');
  const out = [];
  for (let k = 0; k < SETS; k += 1) out.push(...seededShuffle([r[2 * k], r[2 * k + 1], f[2 * k], f[2 * k + 1], d[k]], rand));
  return out.map(s => [s.s, s.a, s.why]);
}

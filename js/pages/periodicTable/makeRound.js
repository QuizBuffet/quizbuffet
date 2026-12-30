// One round: PT.ROUND questions on the elements 1 to upTo, no element twice. mode is one of
// PT.MODES or 'mix' (the modes in turn). A choice question carries four atomic numbers in random
// order, the right one and three others from the same range; find questions are answered on the
// table. rand is Math.random in the browser and a seeded one for the static samples.
import { PT } from '../../data/periodicTable.js';

function draw(pool, rand) {
  return pool.splice(Math.floor(rand() * pool.length), 1)[0];
}

export function makeRound(mode, upTo, rand = Math.random) {
  const pool = Array.from({ length: upTo }, (_, i) => i + 1);
  return Array.from({ length: Math.min(PT.ROUND, upTo) }, (_, i) => {
    const kind = mode === 'mix' ? PT.MODES[i % PT.MODES.length] : mode;
    const z = draw(pool, rand);
    if (kind === 'find') return { kind, z };
    const others = Array.from({ length: upTo }, (_, k) => k + 1).filter(k => k !== z);
    const ch = [z, draw(others, rand), draw(others, rand), draw(others, rand)];
    for (let k = ch.length - 1; k > 0; k--) { const j = Math.floor(rand() * (k + 1)); [ch[k], ch[j]] = [ch[j], ch[k]]; }
    return { kind, z, ch };
  });
}

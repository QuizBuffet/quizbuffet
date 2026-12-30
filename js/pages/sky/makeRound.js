// The questions of one round. mode 'learn' (Start): the figures of the player's step, with a few
// from earlier steps to review, each asked by name, star or season in turn. The other modes ask
// one way about every figure opened so far. A question: { mode, fi, choices, target, ans }.
import { SKY } from '../../data/sky.js';
import { shuffle } from './shuffle.js';
import { nameChoices } from './nameChoices.js';

function ask(figs, fi, mode, open, rand) {
  const f = figs[fi];
  if (mode === 'star' && f.n.length) {
    const [target] = f.n[Math.floor(rand() * f.n.length)];
    return { mode, fi, target, ans: target };
  }
  if (mode === 'season') return { mode, fi, choices: SKY.SEASONS, ans: f.season };
  return { mode: 'name', fi, choices: nameChoices(figs, fi, open, rand), ans: fi };
}

function cycle(list, n, rand) {
  const out = [];
  while (out.length < n && list.length) out.push(...shuffle(list, rand));
  return out.slice(0, n);
}

export function makeRound(figs, mode, step, rand = Math.random) {
  const steps = Math.ceil(figs.length / SKY.STEP);
  const all = figs.map((f, i) => i);
  if (mode !== 'learn') {
    const open = Math.min(figs.length, Math.min(step, steps) * SKY.STEP);
    const pool = all.slice(0, open).filter(i => mode !== 'star' || figs[i].n.length);
    return cycle(pool, SKY.ROUND, rand).map(fi => ask(figs, fi, mode, open, rand));
  }
  const done = step > steps;
  const open = done ? figs.length : step * SKY.STEP;
  const now = done ? all : all.slice((step - 1) * SKY.STEP, open);
  const old = done ? [] : all.slice(0, (step - 1) * SKY.STEP);
  const nOld = old.length ? 3 : 0;
  const picks = shuffle([...cycle(now, SKY.ROUND - nOld, rand), ...cycle(old, nOld, rand)], rand);
  const seen = new Map();
  return picks.map(fi => {
    const s = seen.get(fi) || { k: 0, order: shuffle(SKY.MODES, rand) };
    seen.set(fi, { k: s.k + 1, order: s.order });
    return ask(figs, fi, s.order[s.k % 3], open, rand);
  });
}

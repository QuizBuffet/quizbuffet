// Puts the screen kept through a reload back (see keepRound); false when it cannot.
import { rightIn } from './rightIn.js';

export function resumeMn(ctx, kept, list) {
  const lap = ctx.store.lap;
  const byId = new Map(list.map(s => [s.id, s]));
  if (!lap || !lap.ids.every(id => byId.has(id))) return false;
  const all = lap.ids.map(id => byId.get(id));
  if (kept.v === 'run') {
    if (!(kept.i <= lap.got.length && kept.i < all.length && kept.from <= kept.i)) return false;
    ctx.run = { items: all, got: lap.got, i: kept.i, from: kept.from };
    ctx.view = 'run';
    return true;
  }
  if (!(kept.from < kept.to && kept.to <= lap.got.length)) return false;
  const items = all.slice(kept.from, kept.to);
  const got = lap.got.slice(kept.from, kept.to);
  ctx.result = { items, got, score: rightIn(items, got), total: items.length, from: kept.from, seen: kept.to, all: all.length };
  ctx.view = 'done';
  return true;
}

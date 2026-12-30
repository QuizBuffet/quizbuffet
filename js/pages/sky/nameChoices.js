// Four figures to name: the right one and three others, never an asterism with the constellation
// it belongs to (the Big Dipper beside Ursa Major would be two right answers). Others the player
// has already met come first, then the next ones on the list.
import { shuffle } from './shuffle.js';

export function nameChoices(figs, fi, open, rand = Math.random) {
  const f = figs[fi];
  const ok = (g, i) => i !== fi && g.in !== f.id && f.in !== g.id && !(f.in && g.in === f.in);
  const met = shuffle(figs.map((g, i) => i).filter(i => i < open && ok(figs[i], i)), rand);
  const rest = figs.map((g, i) => i).filter(i => i >= open && ok(figs[i], i));
  return shuffle([fi, ...[...met, ...rest].slice(0, 3)], rand);
}

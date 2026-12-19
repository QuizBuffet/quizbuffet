// Board format, built from the JSON: categories across the top are the test's domains (a
// cert-wide party) or the domain's objectives (a one-domain party), at most PARTY.BOARD_COLS,
// each with one question per difficulty row (100 easy up to 400 hard). A missing difficulty
// takes the nearest one. Too few objectives: the domain splits into numbered sets.
import { PARTY } from '../../../data/party.js';
import { sdKey } from '../../quiz/sudden/sdKey.js';

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function partyBoard(pool, isMix) {
  const groups = new Map();
  for (const q of pool) {
    const g = isMix ? q._storageKey : String(q.objective || '').trim();
    if (!groups.has(g)) groups.set(g, { label: isMix ? q._domainName : g, set: 0, qs: [] });
    groups.get(g).qs.push(q);
  }
  let cols = [...groups.values()].filter(g => g.qs.length >= PARTY.TIERS.length);
  if (cols.length < 2) {
    const all = shuffle([...pool]);
    const n = Math.min(3, Math.floor(all.length / PARTY.TIERS.length));
    cols = Array.from({ length: n }, (_, i) => ({ label: '', set: i + 1, qs: all.filter((_, j) => j % n === i) }));
  }
  if (cols.length > PARTY.BOARD_COLS) {
    const keep = new Set(shuffle([...cols]).slice(0, PARTY.BOARD_COLS));
    cols = cols.filter(c => keep.has(c));
  }
  return {
    cats: cols.map(c => {
      const left = shuffle([...c.qs]);
      const cells = PARTY.TIERS.map((tier, row) => {
        let i = -1;
        for (const d of [0, -1, 1, -2, 2, -3, 3]) {
          i = left.findIndex(q => PARTY.TIERS.indexOf(q.difficulty) === row + d);
          if (i >= 0) break;
        }
        const [q] = left.splice(i >= 0 ? i : 0, 1);
        return { k: sdKey(q), v: PARTY.VALUES[tier], used: false };
      });
      return { label: c.label, set: c.set, cells };
    }),
  };
}

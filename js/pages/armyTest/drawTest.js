// One sitting of the test: for every part its questions, easiest first, an even share of each
// level (the bank's items carry lv 1 to 4), no item twice. Number series are made fresh
// (genSeries) and sentences get a new word order (scrambleWords).
import { AT } from '../../data/armyTest.js';
import { genSeries } from './genSeries.js';
import { scrambleWords } from './scrambleWords.js';

function pick(list, n, rand) {
  const out = [];
  for (let lv = 1; lv <= 4; lv++) {
    const want = Math.floor(n / 4) + (lv <= n % 4 ? 1 : 0);
    const pool = list.filter(x => x.lv === lv);
    for (let i = 0; i < want && pool.length; i++) out.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
  }
  return out;
}

export function drawTest(bank, rand = Math.random) {
  return AT.PARTS.map(part => {
    let items;
    if (part.id === 'series') {
      items = [];
      const seen = new Set();
      for (let lv = 1; lv <= 4; lv++) {
        const want = Math.floor(part.n / 4) + (lv <= part.n % 4 ? 1 : 0);
        for (let i = 0, k = 0; i < want && k < 40; k++) {
          const g = genSeries(lv, rand);
          const id = g.row.join('-');
          if (seen.has(id)) continue;
          seen.add(id); items.push({ ...g, id }); i++;
        }
      }
    } else {
      items = pick(bank[part.id], part.n, rand);
      if (part.id === 'sent') items = items.map(x => ({ ...x, mix: scrambleWords(x.s, rand) }));
    }
    return { id: part.id, items, got: items.map(() => null) };
  });
}

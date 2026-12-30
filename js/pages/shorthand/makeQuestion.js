// One question about an item. read: the form is shown, pick its sound or word from four; pick:
// the sound is named, pick its form from four drawings; write: draw it on the pad. Choices are
// items of the same type (word-signs among word-signs), the item's length pair first (K beside
// G), never two items with the same drawing.
import { SH } from '../../data/shorthand.js';
import { itemInfo } from './itemInfo.js';
import { shuffle } from './shuffle.js';

const ALL = SH.UNITS.flatMap(u => u.items);
const drawing = id => { const it = itemInfo(id); return `${it.form}/${it.mark}`; };

function choicesFor(item, rand) {
  const it = itemInfo(item);
  const same = ALL.filter(x => x !== item && itemInfo(x).type === it.type);
  const fam = SH.STROKES[it.form].fam;
  const near = same.filter(x => fam && SH.STROKES[itemInfo(x).form].fam === fam);
  const picked = [item];
  for (const x of [...shuffle(near, rand), ...shuffle(same, rand)]) {
    if (picked.length === 4) break;
    if (!picked.includes(x) && !picked.some(p => drawing(p) === drawing(x))) picked.push(x);
  }
  return shuffle(picked, rand);
}

export function makeQuestion(k, item, rand = Math.random) {
  if (k === 'write') return { k, item };
  return { k, item, choices: choicesFor(item, rand) };
}

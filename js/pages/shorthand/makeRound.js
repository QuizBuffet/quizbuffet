// The questions of a round. A lesson: every item read once, then writes and picks in turn up to
// SH.ROUND (or four more than the reads), mixed. Read it: SH.FREE read or pick
// questions over the open lessons; Write it: SH.FREE writable items; the review (every lesson
// passed): SH.ROUND of all three over the whole course.
import { SH } from '../../data/shorthand.js';
import { itemInfo } from './itemInfo.js';
import { makeQuestion } from './makeQuestion.js';
import { shuffle } from './shuffle.js';

function cycle(list, n, rand) {
  const out = [];
  while (list.length && out.length < n) out.push(...shuffle(list, rand));
  return out.slice(0, n);
}

export function makeRound(mode, items, rand = Math.random) {
  const writable = items.filter(i => itemInfo(i).writable);
  const pickable = items.filter(i => itemInfo(i).type !== 'brief');
  if (mode === 'write') return cycle(writable, SH.FREE, rand).map(i => makeQuestion('write', i, rand));
  if (mode === 'review') return cycle(items, SH.ROUND, rand).map(i => makeQuestion(writable.includes(i) && rand() < 0.35 ? 'write' : pickable.includes(i) && rand() < 0.4 ? 'pick' : 'read', i, rand));
  if (mode === 'read') return cycle(items, SH.FREE, rand).map(i => makeQuestion(pickable.includes(i) && rand() < 0.4 ? 'pick' : 'read', i, rand));
  const lists = [shuffle(writable, rand).map(i => ['write', i]), shuffle(pickable, rand).map(i => ['pick', i])];
  const out = items.map(i => ['read', i]);
  const total = Math.max(SH.ROUND, items.length + 4);
  for (let r = 0; out.length < total && lists.some(l => l.length); r++) {
    const l = lists[r % 2];
    if (l.length) out.push(l.shift());
  }
  return shuffle(out, rand).map(([k, i]) => makeQuestion(k, i, rand));
}

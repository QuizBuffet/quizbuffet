// The questions of one round: `mode` is who, finish, when or mix (FW.MIX of each, in a shuffled
// order). No line is used twice in a round. Who said it skips laws and amendments (no single
// speaker) and offers three other speakers; Finish the line offers the missing words and the
// three wrong choices; Which came first pairs two lines from different years.
import { FW } from '../../data/famousWords.js';
import { shuffle } from './shuffle.js';

function one(bank, m, used, rand) {
  const free = shuffle(bank.lines.filter(l => !used.has(l.id)), rand);
  if (m === 'who') {
    const l = free.find(x => !bank.doc[x.d].law);
    const who = bank.doc[l.d].who;
    const others = shuffle([...new Set(bank.docs.filter(d => !d.law && d.who !== who).map(d => d.who))], rand).slice(0, 3);
    const ch = shuffle([who, ...others], rand);
    used.add(l.id);
    return { m, l: l.id, ch, ans: ch.indexOf(who) };
  }
  if (m === 'finish') {
    const l = free[0];
    const ch = shuffle([l.b, ...l.x], rand);
    used.add(l.id);
    return { m, l: l.id, ch, ans: ch.indexOf(l.b) };
  }
  const a = free[0];
  const b = free.find(x => bank.doc[x.d].year !== bank.doc[a.d].year);
  used.add(a.id); used.add(b.id);
  return { m, l: [a.id, b.id], ans: bank.doc[a.d].year < bank.doc[b.d].year ? 0 : 1 };
}

export function makeRound(bank, mode, rand = Math.random) {
  const modes = mode === 'mix'
    ? shuffle(FW.MODES.flatMap(m => Array(FW.MIX[m]).fill(m)), rand)
    : Array(FW.ROUND).fill(mode);
  const used = new Set();
  return modes.map(m => one(bank, m, used, rand));
}

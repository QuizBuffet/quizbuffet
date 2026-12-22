// What one phone is shown, as plain JSON: the host renders it for itself and sends it to each
// player. Never carries the right answer before the reveal, and only this player's own pick.
// info: { cert: {slug,name,lang,country}, name (the party's test name), link (join URL) }.
import { sdKey } from '../../quiz/sudden/sdKey.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { partyTurnId } from './partyTurnId.js';
import { PARTY } from '../../../data/party.js';

const pub = q => q && {
  text: q.text, code: q.code || '',
  // The sign the question shows (id and [width, height, alt]), drawn on every phone by signImgHtml.
  sign: q.sign || '', _sign: q._sign || null, diff: q.difficulty || '', dom: q._domainName || '',
  answers: q.answers.map(a => ({ id: a.id, text: a.text, code: a.code || '' })),
  ref: questionRefAttr(q).replace(/^ data-qb-q="|"$/g, ''),
};

export function partyView(state, pool, pid, info, now) {
  const find = k => pool.find(x => sdKey(x) === k);
  const { cur, last } = state;
  const showQ = state.phase === 'q' || state.phase === 'reveal';
  const q = showQ ? find(cur ? cur.k : last?.k) : null;
  const mine = cur?.answers[pid];
  const open = cur || (state.phase === 'reveal' ? last : null);
  return {
    phase: state.phase, conn: state.conn, format: state.format, finale: state.finale, rounds: state.rounds,
    code: state.code, ...info, me: pid,
    players: state.players.map(p => ({ id: p.id, name: p.name, score: p.score, out: p.out, on: p.on, streak: p.streak || 0, best: p.best || 0, fast: p.fast ?? null, spicy: p.spicy || 0 })),
    serial: state.serial, num: state.idx + (state.phase === 'reveal' && !last?.stand ? 0 : 1), total: state.total,
    endsIn: cur?.endsAt ? Math.max(0, cur.endsAt - now) : 0,
    meta: open ? { value: open.value, stand: open.stand, double: !!open.double, cat: catLabel(state, open.cat), diff: find(open.k)?.difficulty || '' } : null,
    q: pub(q),
    answered: cur ? Object.keys(cur.answers) : [],
    mine: mine === undefined ? null : mine,
    mineWrong: !!(cur && !cur.stand && mine !== undefined && q && mine !== q.correct),
    reveal: state.phase === 'reveal' && last ? { ...last, explanation: q?.explanations[q.correct] || '' } : null,
    board: state.board && state.phase === 'board' ? {
      cats: state.board.cats.map((c, i) => catLabel(state, i)),
      rows: state.board.cats[0]?.cells.map(x => x.v) || [],
      used: state.board.cats.map(c => c.cells.map(x => x.used)),
    } : null,
    // Pass the phone hand-off: the points the next question is worth (rounds; a board cell's
    // value is only known once it is picked).
    upNext: state.phase === 'handoff' && !state.stand && state.format === 'rounds' ? nextValue(state, find) : null,
    picker: state.picker,
    turn: state.conn === 'pass' ? partyTurnId(state) : null,
    stand: state.stand ? { n: state.stand.n } : null,
    winners: state.winners, standWinners: state.standWinners,
  };
}

function nextValue(state, find) {
  const q = find(state.plan[state.idx]);
  return q ? PARTY.VALUES[q.difficulty] ?? PARTY.VALUES.medium : null;
}

function catLabel(state, i) {
  const c = state.board?.cats[i];
  return c ? { label: c.label, set: c.set } : null;
}

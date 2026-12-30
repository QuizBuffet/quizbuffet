// Exact distance to mate for "king and up to two pieces (Q, R, B, N) against a lone king",
// White to move, by retrograde analysis over every placement (an endgame table built from the
// mates backwards). Used by scripts/check-chess.mjs to prove each basic mate lesson can be won
// and how fast with best play on both sides. Independent of the browser engine on purpose, so the
// two check each other. Returns the number of White moves to mate, or 0 when there is no forced
// mate (a capture or stalemate lets Black off). Positions in others (same material, White to
// move) are looked up in the same table: the result is [start, ...others].
const KG = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const DIRS = { r: [[1, 0], [-1, 0], [0, 1], [0, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
DIRS.q = [...DIRS.r, ...DIRS.b];

const near = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3))) <= 1;

// squares a unit of type t on sq reaches, sliding until a square in occ (included)
function reach(t, sq, occ) {
  const out = [], f = sq & 7, r = sq >> 3;
  const steps = t === 'k' ? KG : t === 'n' ? KN : null;
  if (steps) {
    for (const [df, dr] of steps) { const nf = f + df, nr = r + dr; if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) out.push(nr * 8 + nf); }
    return out;
  }
  for (const [df, dr] of DIRS[t]) {
    for (let i = 1; ; i++) {
      const nf = f + df * i, nr = r + dr * i;
      if (nf < 0 || nf > 7 || nr < 0 || nr > 7) break;
      const s = nr * 8 + nf;
      out.push(s);
      if (occ.has(s)) break;
    }
  }
  return out;
}

export function mateDepth(fen, others = []) {
  const rows = fen.split(' ')[0].split('/');
  let wk = -1, bk = -1;
  const units = [];
  rows.forEach((row, i) => {
    let f = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) { f += Number(ch); continue; }
      const sq = (7 - i) * 8 + f;
      if (ch === 'K') wk = sq; else if (ch === 'k') bk = sq; else if (/[QRBN]/.test(ch)) units.push([ch.toLowerCase(), sq]); else throw new Error(`mateDepth: only K + Q/R/B/N against k, got ${ch}`);
      f += 1;
    }
  });
  if (fen.split(' ')[1] !== 'w' || units.length < 1 || units.length > 2) throw new Error('mateDepth: White to move, one or two pieces');
  const types = units.map(u => u[0]);
  const m = types.length, size = 64 ** (2 + m);
  const enc = (w, k, p) => w + 64 * k + 4096 * p[0] + (m > 1 ? 262144 * p[1] : 0);
  const dec = i => [i & 63, (i >> 6) & 63, m > 1 ? [(i >> 12) & 63, (i >> 18) & 63] : [(i >> 12) & 63]];
  const legal = (w, k, p) => !near(w, k) && new Set([w, k, ...p]).size === 2 + m;
  // is sq attacked by White, the black king on bks (ignored as a blocker), unit `skip` taken?
  const hit = (sq, w, p, bks, skip) => {
    if (near(w, sq)) return true;
    const occ = new Set([w, ...p.filter((_, j) => j !== skip)]);
    for (let j = 0; j < m; j++) if (j !== skip && p[j] !== sq && reach(types[j], p[j], occ).includes(sq)) return true;
    return false;
  };
  const W = new Uint8Array(size);              // White to move: moves to mate, 0 unknown
  const cnt = new Uint8Array(size);            // Black to move: moves not yet refuted, 255 = escapes
  const B = new Uint8Array(size);              // Black to move: 1 + moves to mate once lost
  let level = [];
  for (let i = 0; i < size; i++) {
    const [w, k, p] = dec(i);
    if (!legal(w, k, p)) { cnt[i] = 255; continue; }
    let n = 0, esc = false;
    for (const s of reach('k', k, new Set())) {
      if (near(s, w)) continue;
      const j = p.indexOf(s);
      if (j >= 0) { if (!hit(s, w, p, k, j)) esc = true; continue; }
      if (!hit(s, w, p, k, -1)) n += 1;
    }
    if (esc) { cnt[i] = 255; continue; }
    cnt[i] = n;
    if (n === 0 && hit(k, w, p, k, -1)) { B[i] = 1; level.push(i); }
  }
  for (let d = 0; level.length; d++) {
    const won = [];
    for (const i of level) {
      const [w, k, p] = dec(i);
      const occ = new Set([w, k, ...p]);
      // un-move a White unit: it came from a square it reaches now (moves are reversible)
      const back = (t, from, put) => {
        for (const s of reach(t, from, occ)) {
          if (occ.has(s)) continue;
          const q = put(s);
          if (!legal(q[0], k, q[1]) || hit(k, q[0], q[1], k, -1)) continue;
          const qi = enc(q[0], k, q[1]);
          if (!W[qi]) { W[qi] = d + 1; won.push(qi); }
        }
      };
      back('k', w, s => [s, p]);
      for (let j = 0; j < m; j++) back(types[j], p[j], s => [w, p.map((x, jj) => (jj === j ? s : x))]);
    }
    level = [];
    for (const qi of won) {
      const [w, k, p] = dec(qi);
      const occ = new Set([w, ...p]);
      for (const s of reach('k', k, new Set())) {
        if (occ.has(s) || near(s, w)) continue;
        const ri = enc(w, s, p);
        if (cnt[ri] === 255 || B[ri]) continue;
        cnt[ri] -= 1;
        if (cnt[ri] === 0) { B[ri] = d + 2; level.push(ri); }
      }
    }
  }
  const look = f => {
    const sq = { K: [], k: [], u: [] };
    f.split(' ')[0].split('/').forEach((row, i) => {
      let c = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) { c += Number(ch); continue; }
        const s = (7 - i) * 8 + c;
        if (ch === 'K') sq.K.push(s); else if (ch === 'k') sq.k.push(s); else sq.u.push([ch.toLowerCase(), s]);
        c += 1;
      }
    });
    // same material in the same order as the table was built for
    const p = types.map(t0 => { const j = sq.u.findIndex(u => u[0] === t0); return j < 0 ? -1 : sq.u.splice(j, 1)[0][1]; });
    if (sq.u.length || p.includes(-1)) throw new Error(`mateDepth: ${f} has other material`);
    return W[enc(sq.K[0], sq.k[0], p)];
  };
  return [W[enc(wk, bk, units.map(u => u[1]))], ...others.map(look)];
}

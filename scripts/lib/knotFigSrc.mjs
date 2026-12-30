// Source of the knot drawings (see "Knots" in CLAUDE.md), turned into js/data/knotFigs.js by
// scripts/build-knots.mjs. Our own drawings: each lesson's last step is the whole knot, drawn
// loose so every crossing shows; earlier steps are the same rope cut short (pre), with a dashed
// arrow along where the end goes next. Figure format: see js/pages/knots/knotSvg.js.

// the first n points of every rope (a step before the end has gone all the way), with the
// over-crossings that still fall inside, and an arrow along the next points of rope `ar`
function pre(fig, ns, ar = 0, ahead = 3) {
  const r = fig.r.map((rp, i) => {
    const n = ns[i] ?? rp.p.length / 2;
    return { ...rp, p: rp.p.slice(0, 2 * n), e: n < rp.p.length / 2 ? 1 : rp.e };
  });
  const l = fig.l && fig.l.filter(L => {
    if (L[0] !== 'r' || !L.includes(':')) return true;
    const [id, range] = L.slice(1).split(':');
    return Number(range.split('-')[1]) < r[Number(id)].p.length / 2;
  });
  const full = fig.r[ar].p, n = r[ar].p.length / 2;
  const a = n < full.length / 2 ? [full.slice(2 * (n - 1), 2 * Math.min(full.length / 2, n + ahead))] : [];
  return { ...fig, r, l, a };
}

// points moved and scaled: p' = (p - c) * s + c + d
function tf(p, { s = 1, sx = s, sy = s, cx = 160, cy = 100, dx = 0, dy = 0 }) {
  return p.map((v, i) => Math.round(i % 2 ? (v - cy) * sy + cy + dy : (v - cx) * sx + cx + dx));
}

// points turned a quarter turn: the hitches drawn on an upright post, laid on a pole
function turn(p, { k = 1.6, j = 1.2 } = {}) {
  return p.map((v, i) => Math.round(i % 2 ? 105 + (p[i - 1] - 160) * j : 160 + (p[i + 1] - 117) * k));
}

// ---------- 2. overhand knot ----------
const OV = { r: [{ c: 0, e: 1, p: [0, 150, 60, 150, 110, 150, 145, 150, 185, 145, 220, 120, 228, 82, 205, 52, 168, 45, 136, 66, 126, 100, 125, 135, 128, 170, 150, 186, 170, 172, 166, 138, 162, 105, 168, 70, 178, 32, 186, 10] }], l: ['r0', 'r0:3-4'] };
// pulled tight: the same knot half the size, with long tails
const OV_TIGHT = { r: [{ c: 0, e: 1, p: [0, 122, 60, 122, 100, 122, ...tf(OV.r[0].p.slice(4), { s: 0.55, cx: 165, cy: 115, dy: -8 }), 205, 40, 260, 40, 312, 46] }], l: ['r0', 'r0:4-5'] };

// ---------- 3. figure-eight knot ----------
const F8 = { r: [{ c: 0, e: 1, p: [0, 150, 40, 150, 95, 150, 150, 150, 190, 142, 225, 110, 222, 70, 195, 47, 158, 45, 132, 66, 124, 100, 124, 135, 122, 172, 98, 190, 72, 176, 66, 140, 70, 108, 90, 88, 140, 86, 162, 98, 190, 120, 215, 150, 240, 182] }], l: ['r0', 'r0:1-2', 'r0:4-5'] };
const F8_TIGHT = { r: [{ c: 0, e: 1, p: [0, 120, 60, 120, ...tf(F8.r[0].p.slice(4), { s: 0.55, cx: 150, cy: 120, dy: -5 }), 214, 150, 262, 156, 314, 156] }], l: ['r0', 'r0:1-2', 'r0:4-5'] };

// ---------- 4. square knot (and the granny) ----------
// two ends twisted twice, in opposite directions: left over right, then right over left
const SQ_A = [20, 200, 70, 198, 118, 190, 130, 179, 160, 168, 190, 157, 202, 146, 190, 135, 160, 124, 130, 113, 118, 102, 130, 91, 160, 80, 190, 69, 202, 58, 190, 47, 160, 36, 130, 25, 118, 14];
const SQ_B = [300, 200, 250, 198, 202, 190, 190, 179, 160, 168, 130, 157, 118, 146, 130, 135, 160, 124, 190, 113, 202, 102, 190, 91, 160, 80, 130, 69, 118, 58, 130, 47, 160, 36, 190, 25, 202, 14];
const SQ = { r: [{ c: 0, e: 1, p: SQ_A }, { c: 1, e: 1, p: SQ_B }], l: ['r0', 'r1', 'r0:3-5', 'r0:15-17'] };
const GRANNY = { r: [{ c: 0, e: 1, p: SQ_A }, { c: 1, e: 1, p: SQ_B }], l: ['r0', 'r1', 'r0:3-5', 'r0:11-13'] };

// ---------- 5. sheet bend ----------
// the blue rope makes the bight; the cream end goes up through it, around behind, and under itself
const SB = { r: [
  { c: 0, e: 1, p: [325, 112, 275, 112, 240, 112, 200, 112, 158, 112, 140, 100, 136, 70, 124, 48, 102, 48, 92, 75, 94, 110, 98, 148, 115, 170, 140, 168, 156, 150, 162, 128, 168, 108, 180, 95] },
  { c: 1, e: 1, p: [-5, 140, 60, 140, 130, 140, 185, 140, 215, 134, 230, 110, 215, 86, 185, 80, 130, 80, 70, 80, 40, 80] },
], l: ['r0', 'r1', 'r0:4-6', 'r0:13-15', 'r0:3-4'] };

// ---------- 6. clove hitch, around a post ----------
const CL = { o: [['post', 140, -10, 40, 220]], r: [{ c: 0, e: 1, p: [0, 126, 60, 127, 110, 128, 140, 130, 162, 134, 186, 140, 160, 148, 134, 148, 148, 135, 163, 112, 178, 88, 186, 78, 160, 68, 134, 60, 150, 74, 166, 94, 182, 112, 220, 118, 270, 120, 318, 121] }], l: ['r0', 'o0', 'r0:2-5', 'r0:13-17', 'r0:7-11'] };
const CL_PULL = { ...CL, a: [[60, 150, 20, 150], [270, 140, 310, 140]] };

// ---------- 10. rolling hitch: a clove hitch with the crossing turn taken twice ----------
const RH_UP = { o: [['post', 140, -10, 40, 220]], r: [{ c: 0, e: 1, p: [30, 205, 80, 160, 118, 118, 140, 104, 162, 130, 186, 160, 160, 168, 134, 166, 148, 150, 164, 128, 180, 108, 188, 100, 160, 120, 134, 142, 148, 128, 164, 108, 180, 88, 188, 80, 160, 72, 134, 66, 150, 82, 166, 102, 182, 120, 220, 126, 270, 128, 318, 130] }], l: ['r0', 'o0', 'r0:2-5', 'r0:19-23', 'r0:7-11', 'r0:13-17'] };
const RH = { o: [['post', -10, 80, 340, 50]], r: [{ c: 0, e: 1, p: [320, 8, 262, 22, 208, 44, 168, 66, ...turn(RH_UP.r[0].p.slice(6, 40)), 92, 98, 104, 118, 112, 140, 114, 172, 108, 205] }], l: ['r0', 'o0', 'r0:3-6', 'r0:20-24', 'r0:8-12', 'r0:14-18'] };

// ---------- 9. timber hitch, on a log ----------
const TH = { o: [['post', -10, 104, 340, 40]], r: [{ c: 0, e: 1, p: [318, 6, 278, 26, 244, 52, 222, 84, 206, 120, 196, 152, 176, 162, 150, 150, 116, 118, 108, 94, 128, 80, 152, 74, 176, 70, 200, 68, 238, 66, 262, 78, 254, 96, 232, 100, 206, 94, 192, 50, 176, 92, 160, 50, 144, 96, 128, 52, 114, 72] }], l: ['r0', 'o0', 'r0:2-6', 'r0:17-18', 'r0:11-12', 'r0:9-10'] };

// ---------- 7. round turn and two half hitches, on a rail ----------
// two full turns round the rail, then the end makes two half hitches round its own standing part
// (drawn like the clove hitch, turned and narrowed: two half hitches are a clove hitch round the rope)
function hitchOnRope(p) {
  return p.map((v, i) => Math.round(i % 2 ? 98 + (148 - v) * 1.05 : 130 - (v - 160) * 0.8));
}
const RT = { o: [['rod', 10, 30, 300, 22]], r: [{ c: 0, e: 1, p: [130, 206, 130, 170, 130, 135, 130, 100, 130, 66, 131, 40, 136, 18, 146, 14, 152, 36, 153, 62, 160, 76, 167, 64, 168, 40, 172, 18, 182, 14, 188, 34, 189, 56, 188, 76, 180, 96, ...hitchOnRope(CL.r[0].p.slice(6, 36)), 84, 128, 52, 124] }], l: ['r0', 'o0', 'r0:6-9', 'r0:13-17', 'r0:0-3', 'r0:18-21', 'r0:29-33', 'r0:23-27'] };

// ---------- 8. bowline ----------
// a small loop with the working part on top; the end comes up through it, round behind the
// standing part and back down through it
const BL_P = [160, -6, 160, 22, 160, 48, 166, 70, 188, 90, 182, 120, 154, 130, 128, 114, 124, 84, 128, 66, 176, 52, 206, 42, 236, 70, 246, 130, 215, 180, 160, 196, 105, 184, 84, 150, 110, 148, 146, 110, 144, 88, 140, 40, 140, 14, 170, 6, 184, 22, 186, 62, 178, 88, 170, 112, 162, 140, 160, 160];
const BL = { r: [{ c: 0, e: 1, p: tf(BL_P, { s: 0.9, cy: 96, dy: 12 }) }], l: ['r0', 'r0:0-1', 'r0:5-7'] };

// ---------- 1. trucker's hitch ----------
// step 1, close up: a slipped overhand loop in the standing part (a bight pushed through a loop)
const TL = { r: [{ c: 0, e: 1, p: [124, -6, 124, 30, 124, 58, 98, 80, 96, 114, 126, 130, 156, 114, 158, 80, 138, 60, 110, 42, 78, 58, 64, 118, 82, 170, 100, 158, 110, 100, 120, 90, 184, 84, 226, 78, 264, 96, 226, 114, 184, 108, 142, 104, 140, 150, 136, 178, 130, 206] }], l: ['r0', 'r0:4-6'] };

// steps 2 to 4: the whole hitch, the loop drawn smaller; a rail at the bottom is the anchor
// (two half hitches round both lines, drawn like the clove hitch round a post)
function hitchOnPair(p) {
  return p.map((v, i) => Math.round(i % 2 ? 132 - (v - 104) * 0.5 : 125 - (p[i] - 160) * 0.95));
}
const TS = { o: [['rod', 10, 172, 300, 16]], r: [{ c: 0, e: 1, p: [...tf(TL.r[0].p.slice(0, 46), { s: 0.55, cx: 124, cy: -6, dx: -24, dy: -5 + 6 * 0.55 - 6 * 0.55 }), 108, 112, 106, 150, 104, 178, 112, 197, 128, 195, 136, 176, 140, 140, 144, 104, 148, 80, 152, 24, 172, 10, 194, 16, 206, 48, 208, 92, ...hitchOnPair(CL.r[0].p.slice(4, 36)), 22, 124] }], l: ['r0', 'o0', 'r0:24-26', 'r0:19-20', 'r0:22-24', 'r0:28-30', 'r0:37-40', 'r0:48-52', 'r0:42-46'] };

export const FIGS = {
  overhand: [pre(OV, [13]), OV, OV_TIGHT],
  'figure-eight': [pre(F8, [13]), pre(F8, [17]), F8, F8_TIGHT],
  'square-knot': [pre(SQ, [6, 6]), pre(SQ, [11, 11]), pre(SQ, [14, 14], 1), SQ, GRANNY],
  'sheet-bend': [pre(SB, [3, 11]), pre(SB, [6, 11]), pre(SB, [14, 11]), SB],
  'clove-hitch': [pre(CL, [9]), pre(CL, [15]), CL, CL_PULL],
  'rolling-hitch': [pre(RH, [10]), pre(RH, [16]), pre(RH, [22]), RH],
  'timber-hitch': [pre(TH, [10]), pre(TH, [19]), TH],
  'round-turn': [pre(RT, [19]), pre(RT, [28]), RT],
  bowline: [pre(BL, [19]), pre(BL, [22]), pre(BL, [25]), BL],
  'truckers-hitch': [TL, pre(TS, [31]), { ...pre(TS, [37]), a: [[224, 40, 224, 104]] }, TS],
};

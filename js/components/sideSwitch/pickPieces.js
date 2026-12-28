// The "sections" the black hole swallows one by one: on-screen blocks found by walking down from
// <body>, splitting any block taller than half the screen into its children, up to MAX pieces.
const MAX = 40;
const DEPTH = 6;

export function pickPieces() {
  const vh = innerHeight, vw = innerWidth;
  const seen = el => {
    if (el.classList.contains('bh-hole')) return false;
    const cs = getComputedStyle(el);
    // A transform does not move a plain inline box, so inline pieces are left out.
    if (cs.display === 'none' || cs.display === 'inline' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  };
  const out = [];
  const walk = (el, depth) => {
    for (const child of el.children) {
      if (out.length >= MAX || child.tagName === 'SCRIPT' || child.tagName === 'STYLE' || !seen(child)) continue;
      const r = child.getBoundingClientRect();
      if (depth < DEPTH && r.height > vh * 0.5 && child.children.length) walk(child, depth + 1);
      // A drawer tucked off the side (side tabs) stays out: moving it would slide it into view.
      else if (Math.min(r.right, vw) - Math.max(r.left, 0) >= r.width * 0.5) out.push(child);
    }
  };
  walk(document.body, 0);
  return out;
}

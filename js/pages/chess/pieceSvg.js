// One piece: the owner's picture (icons/chess/<w|b><letter>.webp, a CSS background) over our own
// simple drawing, which shows until all 12 pictures have loaded (html.ch-art, set by the script in
// the page head, scripts/build-chess.mjs), so a board is never empty on a slow connection.
const BASE = '<rect x="10" y="36" width="25" height="5" rx="2"/>';
const SHAPES = {
  p: '<circle cx="22.5" cy="13" r="6"/><path d="M15 36 L18.5 21 H26.5 L30 36 Z"/>',
  r: '<path d="M14 36 L15.5 19 H29.5 L31 36 Z"/><path d="M12 19 V9 H16.5 V12.5 H20.2 V9 H24.8 V12.5 H28.5 V9 H33 V19 Z"/>',
  n: '<path d="M14 36 C14 30 19 27 20 22 L14 25 L11 21 C13 14 18 9 25 8 L27 5 L29 9 C33 13 32 24 31 36 Z"/><circle cx="21" cy="14" r="1.6" class="ch-eye"/>',
  b: '<path d="M15 36 C14 28 17 21 22.5 12 C28 21 31 28 30 36 Z"/><circle cx="22.5" cy="9" r="3"/><path d="M20 22 L25 17" class="ch-cut"/>',
  q: '<path d="M11 36 L12 17 L17.5 27 L22.5 13 L27.5 27 L33 17 L34 36 Z"/><circle cx="12" cy="14" r="2.6"/><circle cx="22.5" cy="10" r="2.6"/><circle cx="33" cy="14" r="2.6"/>',
  k: '<path d="M14 36 L16.5 22 H28.5 L31 36 Z"/><path d="M13.5 22 C13.5 14 31.5 14 31.5 22 Z"/><path d="M21 3.5 H24 V7 H27.5 V10 H24 V15 H21 V10 H17.5 V7 H21 Z"/>',
};

export function pieceSvg(p) {
  const c = p === p.toUpperCase() ? 'w' : 'b', k = p.toLowerCase();
  return `<span class="ch-pc ch-${c}${k}"><svg class="ch-p${c}" viewBox="0 0 45 45" aria-hidden="true" focusable="false"><g>${SHAPES[k]}${BASE}</g></svg></span>`;
}

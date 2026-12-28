// Line-drawing emblems for the Other Side hub (scripts/build-other-side.mjs), one per game id in
// js/data/otherSide.js. 24x24, stroked with currentColor, so the card picks the colour. Our own
// simple drawings (the owner's design said to redraw them freely).
const P = {
  'mental-math': '<path d="M4 7h6M7 4v6M14 7h6M4.5 15.5l5 5M9.5 15.5l-5 5M14 16h6M14 20h6"/>',
  subnetting: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><rect x="8.5" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v3h11V9M12 12v3"/>',
  piano: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  typing: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M7 10h.01M11 10h.01M15 10h.01M17 10h.01M8 14.5h8"/>',
  shorthand: '<path d="M3 15c2-3 3-3 4.5 0s2.5 2 3.5-2 2-7 3.5-4 .5 7 2.5 7 2.5-2 4-3"/>',
  'sign-language': '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7-2.5 0-4-1.2-5.2-3.2L4 13.6a1.5 1.5 0 0 1 2.4-1.8L8 14"/>',
  morse: '<path d="M4 8h.01M8 8h6M18 8h2M4 16h6M14 16h.01M18 16h.01"/>',
  'famous-words': '<path d="M7 3h9a2 2 0 0 1 2 2v14a2 2 0 0 0 2 2H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM9 8h6M9 12h6M9 16h4"/>',
  languages: '<path d="M4 4h16v12H9l-5 4z"/><path d="M8 8.5h8M8 12h5"/>',
  maps: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  flags: '<path d="M6 21V4M6 4h11l-2.5 4L17 12H6"/>',
  constellations: '<circle cx="4" cy="6" r="1.5"/><circle cx="10" cy="9" r="1.5"/><circle cx="15" cy="7" r="1.5"/><circle cx="18" cy="14" r="1.5"/><circle cx="13" cy="19" r="1.5"/><path d="M5.3 6.8l3.4 1.6M11.4 8.6l2.2-1M15.8 8.3l1.5 4.4M17 15.2l-2.8 2.9"/>',
  anatomy: '<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/><path d="M6.5 12h3l1.5-2.5 2 4.5 1.5-2h3"/>',
  'periodic-table': '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M10 16V8h4.5M10 12h3.5"/>',
  clouds: '<path d="M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z"/>',
  drawing: '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5zM13.5 7l3 3"/>',
  knots: '<path d="M3 15c2.5 0 3.5-1 4.5-3s2.5-4 5-4 3.5 2 2 4-4.5 2-4 0 3.5-2 6.5-1 3 3 4 3"/>',
  chess: '<circle cx="12" cy="6" r="2.5"/><path d="M10 9.5h4l1.5 7.5h-7zM6.5 20h11"/>',
  manners: '<path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M9 3v3M12 3v3"/>',
  detective: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/>',
};

export function osIcon(id) {
  const body = P[id];
  if (!body) throw new Error(`osIcons.mjs: no emblem for game "${id}"`);
  return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

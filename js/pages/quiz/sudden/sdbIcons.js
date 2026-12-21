// Inline SVG icons for the Sudden Death scoreboard (decorative, aria-hidden; every state they
// mark is also said in words): heart, check, cross, arrows, clock and flag.
const svg = (d, w = 16, extra = '') => `<svg viewBox="0 0 16 16" width="${w}" height="${w}" aria-hidden="true" focusable="false"${extra}>${d}</svg>`;
const line = p => `<path d="${p}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

export const heartSvg = cls => `<svg class="${cls}" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8 14.2 2.1 8.6A3.6 3.6 0 0 1 8 3.9a3.6 3.6 0 0 1 5.9 4.7z"/></svg>`;
export const CHECK = svg(line('M3 8.5l3.2 3.2L13 4.8'), 15);
export const CROSS = svg(line('M4 4l8 8M12 4l-8 8'), 14);
export const ARROW_R = svg(line('M2.5 8h11M9 3.5 13.5 8 9 12.5'), 17);
export const ARROW_L = svg(line('M13.5 8h-11M7 3.5 2.5 8 7 12.5'), 17);
export const CLOCK = svg('<circle cx="8" cy="9" r="5.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 6v3.2l2 1.3M6.3 1.8h3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>', 15);
export const FLAG = svg('<path d="M3.5 14.5V2.5M3.5 3h8l-1.8 3 1.8 3h-8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>', 14);

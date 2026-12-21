// Inline SVG icons for Word Scramble (no emoji, no image files): the hint bulb, the check on the
// SET stamp and the arrow on the call-to-action buttons. All aria-hidden; colour is currentColor.
const svg = (w, body) => `<svg viewBox="0 0 16 16" width="${w}" height="${w}" aria-hidden="true" focusable="false">${body}</svg>`;
export const SCR_BULB = svg(16, '<path d="M8 1.6a4.6 4.6 0 0 0-2.7 8.3c.5.4.8.9.8 1.4V12h3.8v-.7c0-.5.3-1 .8-1.4A4.6 4.6 0 0 0 8 1.6Z" fill="#F2B233" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M6.2 13.6h3.6M6.8 15h2.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>');
export const SCR_CHECK = svg(14, '<path d="M2.5 8.4 6.2 12 13.5 4.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>');
export const SCR_ARROW = svg(14, '<path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>');

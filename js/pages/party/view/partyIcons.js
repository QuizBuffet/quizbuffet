// Inline SVG icons for the Make it social table (currentColor, decorative, aria-hidden). No emoji
// anywhere: the phone, the generic player, the star on the score pill, the right and wrong marks
// on a revealed answer, and the arrow some buttons carry.
const svg = (box, body, size = 18) => `<svg viewBox="0 0 ${box} ${box}" width="${size}" height="${size}" aria-hidden="true" focusable="false">${body}</svg>`;

export const PT_PHONE = svg(24, '<rect x="6.5" y="2" width="11" height="20" rx="2.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 18.2h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', 30);
export const PT_PERSON = svg(24, '<circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4.5 21c.6-4.3 3.6-6.6 7.5-6.6s6.9 2.3 7.5 6.6z" fill="currentColor"/>', 20);
export const PT_STAR = svg(16, '<path fill="currentColor" d="M8 .9l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.8l-4.4 2.5 1.1-4.9L.9 6l5-.5z"/>', 14);
export const PT_CHECK = svg(16, '<path d="M3 8.6l3.2 3.1L13 4.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', 16);
export const PT_CROSS = svg(16, '<path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>', 16);
export const PT_PLUS = svg(16, '<path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', 14);
export const PT_WIFI = svg(24, '<path d="M2.5 9a14 14 0 0 1 19 0M5.8 12.4a9.3 9.3 0 0 1 12.4 0M9.1 15.8a4.6 4.6 0 0 1 5.8 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="19.2" r="1.6" fill="currentColor"/>', 30);

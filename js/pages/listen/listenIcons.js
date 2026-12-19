// Inline SVG icons for the Listen controls (currentColor, no colours of their own).
const svg = (d, size = 26) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="${d}" fill="currentColor"/></svg>`;

export const LISTEN_ICONS = {
  play: svg('M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z', 30),
  pause: svg('M6 4h4v16H6zM14 4h4v16h-4z', 30),
  prev: svg('M5 5h2.5v14H5zM19 5.6v12.8a.8.8 0 0 1-1.24.67L9.5 13.3a1.5 1.5 0 0 1 0-2.6l8.26-5.77A.8.8 0 0 1 19 5.6z'),
  next: svg('M16.5 5H19v14h-2.5zM5 5.6v12.8a.8.8 0 0 0 1.24.67l8.26-5.77a1.5 1.5 0 0 0 0-2.6L6.24 4.93A.8.8 0 0 0 5 5.6z'),
};

// Inline SVG icons for Listen (currentColor, no colours of their own).
const svg = (d, size = 26) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="${d}" fill="currentColor"/></svg>`;
const line = (d, size) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const LISTEN_ICONS = {
  play: svg('M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z', 34),
  pause: svg('M6 4h4v16H6zM14 4h4v16h-4z', 34),
  prev: svg('M5 5h2.5v14H5zM19 5.6v12.8a.8.8 0 0 1-1.24.67L9.5 13.3a1.5 1.5 0 0 1 0-2.6l8.26-5.77A.8.8 0 0 1 19 5.6z', 22),
  next: svg('M16.5 5H19v14h-2.5zM5 5.6v12.8a.8.8 0 0 0 1.24.67l8.26-5.77a1.5 1.5 0 0 0 0-2.6L6.24 4.93A.8.8 0 0 0 5 5.6z', 22),
  check: line('M5 12.5l4.5 4.5L19 7.5', 16),
  close: line('M6 6l12 12M18 6 6 18', 18),
  gear: line('M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.54 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1z', 20),
};

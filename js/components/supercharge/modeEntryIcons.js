// Inline SVG icons for the buttons under a test's Start (renderModeEntry.js). Pure markup, no
// colours of their own (currentColor). Their motion lives in css/style.css ("Test page entry"):
// the social dots drift in and orbit like planets, two first and then more joining; the
// Supercharge bolt strikes (flicker, glow, sparks) every few seconds and on hover or focus.
// With prefers-reduced-motion they stay still in their gathered, lit state.
const dot = (i, a) => `<g class="mo-g mo-${i}" style="--a:${a}deg"><circle class="mo-dot" cx="16" cy="16" r="${i < 3 ? 3.1 : 2.5}" fill="currentColor"/></g>`;

export const ORBIT_ICON = `<svg class="mode-orbit" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
  <circle cx="16" cy="16" r="12.5" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 3" opacity=".4"/>
  ${dot(1, 0)}${dot(2, 180)}${dot(3, 90)}${dot(4, 290)}
</svg>`;

export const BOLT_ICON = `<svg class="sc-bolt" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
  <circle class="sc-glow" cx="16" cy="16" r="13" fill="currentColor"/>
  <g class="sc-sparks" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
    <path d="M5 9l3 1.5M4.5 17h3.2M26.5 14h-3M27 22l-3-1.5"/>
  </g>
  <path class="sc-bolt-p" d="M18.2 3 8 17.6h7l-1.6 11.4L24 14.2h-7z" fill="currentColor"/>
</svg>`;

export const CHEVRON = '<svg class="sc-chev" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Flashcards: a card over a tilted one; the front card flips (a quick turn) every few seconds and
// on hover or focus, still under reduced motion.
export const FLASH_ICON = `<svg class="mode-flash" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
  <rect x="10" y="4" width="15" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55" transform="rotate(14 17.5 14)"/>
  <g class="mf-front"><rect x="6.5" y="8" width="15" height="20" rx="2.5" fill="currentColor"/>
  <path class="mf-line" d="M10 15h8M10 19.5h5.5" fill="none" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`;

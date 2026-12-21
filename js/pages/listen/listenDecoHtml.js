// The terrace's decoration: a few static lemons around the card (inline SVG, aria-hidden,
// no image files). n picks the lemon's place class (lsn-lemon-1 to 5, see listenCss.js).
const LEMON = '<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false"><ellipse cx="31" cy="33" rx="25" ry="19.5" fill="#f2d14c"/><ellipse cx="24" cy="27" rx="11" ry="6" fill="#f9e690"/><circle cx="56.5" cy="34" r="3.2" fill="#dcb52b"/><path d="M27 15C20 9 22 2 31 1c2 7-.5 12-4 14z" fill="#6c9944"/></svg>';

export function listenDecoHtml(n) {
  return `<span class="lsn-lemon lsn-lemon-${n}" aria-hidden="true">${LEMON}</span>`;
}

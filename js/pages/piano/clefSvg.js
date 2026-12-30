// The treble (G) and bass (F) clefs, drawn as plain strokes in code (no font, no scan). The treble
// clef's curl circles the G line, the bass clef's dot and its two dots sit around the F line.
// base = the y of the staff's bottom line; one line space is 10 units.
export function clefSvg(clef, base) {
  if (clef === 'treble') {
    const g = base - 10;
    return `<g transform="translate(26 ${g})" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 32C-6 38 3 37 3 31C3 15-1-15 2-30C4-42 12-40 10-30C8-20-10-12-11 2C-12 14 0 18 6 14C12 10 10 0 2-1C-4-2-6 6 0 9"/><circle cx="-4" cy="32" r="3.2" fill="currentColor" stroke="none"/></g>`;
  }
  const f = base - 30;
  return `<g transform="translate(16 ${f})" fill="currentColor"><circle cx="0" cy="0" r="3.6"/><path d="M0 0C0-9 8-11 13-7C19-2 17 10 10 17C6 21 0 25-4 27" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-5" r="2.1"/><circle cx="23" cy="5" r="2.1"/></g>`;
}

// Search text as plain tokens: accents dropped, lower case, "+" read as "plus" and "&" as "and",
// every other non-letter, non-digit a break ("Security+" -> security plus, "SY0-701" -> sy0 701).
export function searchTokens(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\+/g, ' plus ').replace(/&/g, ' and ')
    .split(/[^a-z0-9]+/).filter(Boolean);
}

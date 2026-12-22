// Text for matching: accents dropped, lower case, spaces squashed ("Câble" and "cable" match).
export function foldText(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

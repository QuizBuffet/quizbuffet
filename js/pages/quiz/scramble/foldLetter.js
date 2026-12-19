// Upper case without accents, for comparing a typed key or a scramble with a term ("é" -> "E").
export function foldLetter(s) {
  return String(s).normalize('NFD').replace(/\p{M}/gu, '').toUpperCase();
}

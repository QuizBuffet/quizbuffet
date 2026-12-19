// One tile letter in upper case for the test's language, kept as is when upper case would
// change its length (German sharp s).
export function scrUpper(ch, lang) {
  let up = ch;
  try { up = ch.toLocaleUpperCase(lang || 'en'); } catch (_) { up = ch.toUpperCase(); }
  return [...up].length === 1 ? up : ch;
}

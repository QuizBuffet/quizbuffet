// The typed answer as a whole number (spaces and thousands commas ignored), or null when it is
// not one.
export function readAnswer(text) {
  const s = String(text).replace(/[\s,]/g, '');
  return /^\d{1,7}$/.test(s) ? Number(s) : null;
}

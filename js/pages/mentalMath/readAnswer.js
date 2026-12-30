// The typed answer as a whole number, a leading minus allowed (spaces and thousands commas ignored), or null when it is
// not one.
export function readAnswer(text) {
  const s = String(text).replace(/[\s,]/g, '').replace(/^\u2212/, '-');
  return /^-?\d{1,7}$/.test(s) ? Number(s) : null;
}

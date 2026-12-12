// Splits a Complete the Words passage on {letters}: even indexes are shown text, odd are the gaps.
export function parseGaps(text) {
  return String(text).split(/\{([^}]*)\}/);
}

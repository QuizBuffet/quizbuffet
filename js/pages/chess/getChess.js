// This browser's chess lesson record: localStorage.qb_chess = { solved: { <lesson id>: fewest
// moves it was solved in }, plays: lessons finished, taught: { <lesson id>: 1 } lessons followed step by step to the end }.
export function getChess() {
  try { return { solved: {}, plays: 0, ...JSON.parse(localStorage.getItem('qb_chess') || '{}') }; } catch { return { solved: {}, plays: 0 }; }
}

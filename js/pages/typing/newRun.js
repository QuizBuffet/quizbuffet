// A fresh typing run over `text`: { kind 'page', 'day', 'lesson', 'try' or 'drill', text, pos
// (next character), errors (characters missed on the first try), miss (the current character
// was already missed), bad (their positions), ms (typing time), last (time of the last key),
// streak (right keys in a row), best (the longest streak), recent (times of the last right
// keys, for the live speed), okAt (time of the last right key) and slow ({ <character>: [ms,
// count] }, the time each character took, see typeChar.js), extra }.
export function newRun(kind, text, extra = {}) {
  return { kind, text, pos: 0, errors: 0, miss: false, bad: new Set(), ms: 0, last: 0, streak: 0, best: 0, recent: [], okAt: 0, slow: {}, ...extra };
}

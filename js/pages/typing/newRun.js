// A fresh typing run over `text`: { kind 'page' or 'lesson', text, pos (next character),
// errors (characters missed on the first try), miss (the current character was already
// missed), bad (their positions), ms (typing time), last (time of the last key), streak (right
// keys in a row), best (the longest streak), recent (times of the last right keys, for the live
// speed), extra }.
export function newRun(kind, text, extra = {}) {
  return { kind, text, pos: 0, errors: 0, miss: false, bad: new Set(), ms: 0, last: 0, streak: 0, best: 0, recent: [], ...extra };
}

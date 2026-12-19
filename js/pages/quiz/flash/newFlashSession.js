// A fresh deck session for a scope, on the intro screen (see getFlashSession.js).
export function newFlashSession(scope, keys = [], status = 'intro') {
  return { scope, status, keys, i: 0, flipped: false, reviewed: 0, knew: 0, sent: false };
}

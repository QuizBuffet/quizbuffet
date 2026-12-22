// True when the user agent's operating system and navigator.platform plainly disagree
// (a Windows user agent on a Linux machine, for example). Used by botSignals.js.
export function platformMismatch(ua, p) {
  if (!p) return false;
  if (/Windows NT/.test(ua)) return !/^Win/.test(p);
  if (/Macintosh/.test(ua)) return !/^Mac/.test(p);
  if (/iPhone|iPad|iPod/.test(ua)) return !/^(iPhone|iPad|iPod)/.test(p);
  if (/Android/.test(ua)) return !/^(Linux|Android|null)/i.test(p);
  if (/X11; Linux/.test(ua)) return !/^Linux/.test(p);
  return false;
}

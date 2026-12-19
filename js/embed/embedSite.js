// Host name of the site the quiz is embedded on (the iframe's referrer), for analytics only:
// no path or query, so no page or visitor detail is sent. 'direct' when opened on its own.
export function embedSite() {
  try {
    if (window.top === window.self) return 'direct';
  } catch (_) { /* cross-origin parent: embedded */ }
  try { return new URL(document.referrer).hostname || 'unknown'; } catch (_) { return 'unknown'; }
}

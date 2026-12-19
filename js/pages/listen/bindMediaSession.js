// Lock-screen and earbud buttons (Media Session API) where the browser supports it: play,
// pause, next and previous call the player; update() sets the title and the playing state.
// unbind() clears every handler on exit.
const ACTIONS = ['play', 'pause', 'nexttrack', 'previoustrack', 'stop'];

export function bindMediaSession(handlers) {
  const ms = navigator.mediaSession;
  if (!ms) return { update() {}, unbind() {} };
  for (const a of ACTIONS) {
    try { ms.setActionHandler(a, handlers[a] || null); } catch (_) {}
  }
  return {
    update(title, artist, playing) {
      try {
        if ('MediaMetadata' in window) ms.metadata = new MediaMetadata({ title, artist, album: 'QuizBuffet', artwork: [{ src: '/icons/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png' }] });
        ms.playbackState = playing ? 'playing' : 'paused';
      } catch (_) {}
    },
    unbind() {
      for (const a of ACTIONS) { try { ms.setActionHandler(a, null); } catch (_) {} }
      try { ms.metadata = null; ms.playbackState = 'none'; } catch (_) {}
    },
  };
}

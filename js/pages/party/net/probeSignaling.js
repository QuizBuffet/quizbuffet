// Can this network reach the PeerJS signaling server (the matchmaking service that introduces
// the phones)? Opens its WebSocket with a throwaway id and closes it at once. Resolves true when
// the socket opens within ms, false on an error or timeout. Sends nothing else.
import { PARTY } from '../../../data/party.js';

export function probeSignaling(ms, url = PARTY.SIGNAL_WS) {
  return new Promise(resolve => {
    let ws = null;
    let done = false;
    const end = ok => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { ws?.close(); } catch (_) {}
      resolve(ok);
    };
    const timer = setTimeout(() => end(false), ms);
    try {
      const id = `quizbuffet-check-${Math.random().toString(36).slice(2, 12)}`;
      const token = Math.random().toString(36).slice(2, 12);
      ws = new WebSocket(`${url}?key=peerjs&id=${id}&token=${token}`);
      ws.onopen = () => end(true);
      ws.onerror = () => end(false);
      ws.onclose = () => end(false);
    } catch (_) { end(false); }
  });
}

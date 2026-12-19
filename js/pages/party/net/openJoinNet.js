// A player's phone: connects to the host phone's room (PARTY.PEER_PREFIX + code) through the
// PeerJS cloud signaling server, then talks to it directly over WebRTC (public STUN only).
// h: { onOpen(), onData(msg), onClose(), onFail(type) } where type 'peer-unavailable' means
// no room with that code. Returns { send(msg), destroy() }.
import { PARTY } from '../../../data/party.js';
import { loadPeer } from './loadPeer.js';

export function openJoinNet(code, h) {
  let peer = null;
  let conn = null;
  let dead = false;
  loadPeer().then(Peer => {
    if (dead) return;
    peer = new Peer({ config: { iceServers: PARTY.ICE }, debug: 0 });
    peer.on('open', () => {
      conn = peer.connect(PARTY.PEER_PREFIX + code, { reliable: true, serialization: 'json' });
      conn.on('open', () => h.onOpen());
      conn.on('data', msg => h.onData(msg));
      conn.on('close', () => { if (!dead) h.onClose(); });
      conn.on('error', () => { if (!dead) h.onClose(); });
    });
    peer.on('error', err => { if (!dead) h.onFail(err.type); });
  }, () => h.onFail('load'));
  return {
    send(msg) { try { if (conn?.open) conn.send(msg); } catch (_) {} },
    destroy() { dead = true; try { peer?.destroy(); } catch (_) {} },
  };
}

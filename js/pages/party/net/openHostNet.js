// The host phone's side of online play: registers the room on the PeerJS cloud signaling
// server as PARTY.PEER_PREFIX + code (a taken code gets a new one), then every player's phone
// connects straight to this one over WebRTC (free public STUN only, no TURN relay).
// h: { onOpen(code), onConn(conn), onData(conn, msg), onClose(conn), onFail(type) }.
// Returns { send(conn, msg), destroy() }.
import { PARTY } from '../../../data/party.js';
import { loadPeer } from './loadPeer.js';
import { roomCode } from './roomCode.js';

export function openHostNet(h) {
  let peer = null;
  let dead = false;
  let tries = 0;
  const attempt = Peer => {
    if (dead) return;
    const code = roomCode();
    peer = new Peer(PARTY.PEER_PREFIX + code, { config: { iceServers: PARTY.ICE }, debug: 0 });
    peer.on('open', () => h.onOpen(code));
    peer.on('connection', conn => {
      conn.on('open', () => h.onConn(conn));
      conn.on('data', msg => h.onData(conn, msg));
      conn.on('close', () => h.onClose(conn));
      conn.on('error', () => h.onClose(conn));
    });
    peer.on('disconnected', () => { if (!dead && !peer.destroyed) peer.reconnect(); });
    peer.on('error', err => {
      if (dead) return;
      if (err.type === 'unavailable-id' && tries++ < 3) { peer.destroy(); attempt(Peer); return; }
      if (['network', 'server-error', 'socket-error', 'socket-closed', 'browser-incompatible', 'unavailable-id', 'ssl-unavailable'].includes(err.type) && !peer.open) h.onFail(err.type);
    });
  };
  loadPeer().then(attempt, () => h.onFail('load'));
  return {
    send(conn, msg) { try { if (conn.open) conn.send(msg); } catch (_) {} },
    destroy() { dead = true; try { peer?.destroy(); } catch (_) {} },
  };
}

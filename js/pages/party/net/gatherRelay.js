// Can this phone reach the TURN relay? One throwaway RTCPeerConnection that may only use relay
// candidates (iceTransportPolicy 'relay'), with the given TURN servers. Resolves true as soon
// as a relay candidate appears, false when gathering ends or ms passes without one. The
// connection is closed at once; no candidate is kept, stored or sent.
export function gatherRelay(iceServers, ms) {
  return new Promise(resolve => {
    let pc = null;
    let done = false;
    const end = ok => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { pc?.close(); } catch (_) {}
      resolve(ok);
    };
    const timer = setTimeout(() => end(false), ms);
    try {
      pc = new RTCPeerConnection({ iceServers, iceTransportPolicy: 'relay' });
      pc.createDataChannel('check');
      pc.onicecandidate = e => {
        const c = e.candidate;
        if (!c) { end(false); return; }
        const type = c.type || (String(c.candidate || '').match(/ typ (\w+)/) || [])[1];
        if (type === 'relay') end(true);
      };
      pc.createOffer().then(o => pc.setLocalDescription(o)).catch(() => end(false));
    } catch (_) { end(false); }
  });
}

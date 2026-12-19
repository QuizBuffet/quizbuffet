// Asks the given STUN servers, through one throwaway RTCPeerConnection with a data channel, how
// this phone looks from the internet, and resolves to the server-reflexive (srflx) candidates:
// [{ ip, port, base }] where base names the local socket (Chrome's network-id, else raddr:rport,
// else ''; with several local sockets and no way to tell them apart, each gets its own
// base so they are never compared). No srflx before ms means outbound UDP to STUN is blocked. The connection is closed
// afterwards; nothing is sent anywhere else or stored.
export function gatherSrflx(iceServers, ms) {
  return new Promise(resolve => {
    const found = [];
    let hosts = 0;
    let pc = null;
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { pc?.close(); } catch (_) {}
      if (hosts > 1) found.forEach((c, i) => { if (!c.base) c.base = `?${i}`; });
      resolve(found);
    };
    const timer = setTimeout(end, ms);
    try {
      pc = new RTCPeerConnection({ iceServers });
      pc.createDataChannel('check');
      pc.onicecandidate = e => {
        const c = e.candidate;
        if (!c) { end(); return; }
        const line = c.candidate || '';
        const type = c.type || (line.match(/ typ (\w+)/) || [])[1];
        if (type === 'host' && / udp /i.test(line)) hosts++;
        if (type !== 'srflx') return;
        const parts = line.split(' ');
        const ip = c.address || parts[4] || '';
        const port = Number(c.port || parts[5] || 0);
        const net = (line.match(/network-id (\d+)/) || [])[1];
        const raddr = c.relatedAddress || (line.match(/raddr (\S+)/) || [])[1] || '';
        const rport = Number(c.relatedPort || (line.match(/rport (\d+)/) || [])[1] || 0);
        const base = net ? `n${net}` : rport ? `${raddr}:${rport}` : '';
        if (ip && port) found.push({ ip, port, base });
      };
      pc.onicegatheringstatechange = () => { if (pc.iceGatheringState === 'complete') end(); };
      pc.createOffer().then(o => pc.setLocalDescription(o)).catch(end);
    } catch (_) { end(); }
  });
}

// Loads the vendored PeerJS (js/vendor/peerjs, MIT) once, only when a player picks online
// play, and resolves to its Peer class. Pass the phone never calls this.
let loading = null;

export function loadPeer() {
  if (window.Peer) return Promise.resolve(window.Peer);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = '/js/vendor/peerjs/peerjs.min.js';
      s.async = true;
      s.onload = () => (window.Peer ? resolve(window.Peer) : reject(new Error('peerjs')));
      s.onerror = () => { loading = null; s.remove(); reject(new Error('peerjs')); };
      document.head.appendChild(s);
    });
  }
  return loading;
}

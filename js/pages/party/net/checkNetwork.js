// Network preflight for online Make it social, run only after someone chose to play online (host:
// Play online; player: Join). Within PARTY.CHECK_MS it tests, at the same time, whether the
// PeerJS signaling server can be reached and whether UDP to two public STUN servers (Google's
// and Cloudflare's) works, and reads the NAT type from their answers. Resolves to
// { signaling, udp, natType, verdict, isolation: 'undetectable' }, verdict one of 'ok',
// 'likely-blocked', 'blocked', 'unsupported' (no WebRTC in this browser). Guest Wi-Fi client
// isolation (phones on one network cannot see each other) cannot be seen from one phone.
// When PARTY.TURN is set it also fetches the relay credentials (fetchTurn) and checks that a
// relay candidate can be gathered (gatherRelay): relay true/false (null when TURN is off). go:
// online play should continue (ok, or a bad verdict the relay gets around while signaling
// works); relayed: go only thanks to the relay, so the screens say the game will use it.
// Sends one party_net_check event (the verdict only); no IP or candidate leaves this function.
// opts (tests): { stun, signalUrl, ms }.
import { PARTY } from '../../../data/party.js';
import { probeSignaling } from './probeSignaling.js';
import { gatherSrflx } from './gatherSrflx.js';
import { classifyNat } from './classifyNat.js';
import { netVerdict } from './netVerdict.js';
import { fetchTurn } from './fetchTurn.js';
import { gatherRelay } from './gatherRelay.js';
import { turnEnabled } from './turnEnabled.js';
import { trackEvent } from '../../../analytics/trackEvent.js';

export async function checkNetwork(opts = {}) {
  const ms = opts.ms || PARTY.CHECK_MS;
  let out;
  if (typeof RTCPeerConnection !== 'function') {
    out = { signaling: false, udp: false, natType: 'unknown', verdict: 'unsupported', relay: null };
  } else {
    const stun = opts.stun || [...PARTY.ICE, ...PARTY.CHECK_STUN];
    const relayProbe = turnEnabled()
      ? fetchTurn().then(turn => (turn.length ? gatherRelay(turn, ms) : false))
      : Promise.resolve(null);
    const [signaling, cands, relay] = await Promise.all([probeSignaling(ms, opts.signalUrl), gatherSrflx(stun, ms), relayProbe]);
    const natType = classifyNat(cands);
    out = { signaling, udp: natType !== 'none', natType, verdict: netVerdict(signaling, natType), relay };
  }
  out.go = out.verdict === 'ok' || (out.signaling && out.relay === true);
  out.relayed = out.go && out.verdict !== 'ok';
  out.isolation = 'undetectable';
  trackEvent('party_net_check', { verdict: out.verdict.replace('-', '_') });
  return out;
}

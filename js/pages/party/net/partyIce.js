// The ICE servers handed to PeerJS for online play: PARTY.ICE (public STUN) plus, when
// PARTY.TURN is configured, Metered's TURN relay entries (fetchTurn; [] when off or failed).
// iceTransportPolicy stays 'all', so a direct connection is always tried first and the relay
// carries the game only when the phones cannot reach each other.
import { PARTY } from '../../../data/party.js';
import { fetchTurn } from './fetchTurn.js';

export async function partyIce() {
  return [...PARTY.ICE, ...(await fetchTurn())];
}

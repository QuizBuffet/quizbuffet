// Make it social rules (js/pages/party, see "Make it social (live play)" in CLAUDE.md). Pure data, no imports.
export const PARTY = {
  COUNTDOWN_MS: 3000,       // "3, 2, 1" before every online question
  QUESTION_MS: 20000,       // an online question closes after this long
  CONNECT_MS: 15000,        // no player connected by then: show the mobile data advice and pass the phone
  MAX_PLAYERS: 8,
  MIN_PLAYERS: 2,
  ROUNDS: [5, 10, 15],      // questions per game in rounds format (pass the phone: rounded up to full laps)
  DEFAULT_ROUNDS: 10,
  BOARD_COLS: 5,            // board categories at most (the test's domains, or a domain's objectives)
  VALUES: { easy: 100, medium: 200, 'medium-hard': 300, hard: 400 },
  TIERS: ['easy', 'medium', 'medium-hard', 'hard'],
  // Scoring (engine/partyScore.js): a right answer earns its value plus a speed bonus of up to
  // SPEED_MAX of it (full under SPEED_FULL_MS, none from SPEED_ZERO_MS, timed on the host phone
  // from when the question shows); COMBO_AT wins in a row double it; the last question doubles it.
  SPEED_MAX: 0.5,
  SPEED_FULL_MS: 2000,
  SPEED_ZERO_MS: 10000,
  COMBO_AT: 3,
  COMBO_X: 2,
  LAST_X: 2,
  STAND_BONUS: 500,         // last player standing earns this before the final ranking
  STAND_MAX: 15,            // finale questions (or laps) at most; every survivor then earns the bonus
  STAND_STEP: 4,            // finale difficulty: Sudden Death streak = finale question number x this
  NAME_MAX: 16,
  CODE_LEN: 4,
  CODE_CHARS: 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
  PEER_PREFIX: 'quizbuffet-party-',
  // Free public STUN. Passing our own list also drops PeerJS's default TURN servers.
  ICE: [{ urls: 'stun:stun.l.google.com:19302' }],
  // Optional TURN relay for networks that block direct connections (net/fetchTurn.js, "TURN
  // relay" in CLAUDE.md). Empty app or apiKey = off: STUN only, exactly as before. app: the
  // Metered app name (<app>.metered.live); apiKey: the TURN credential API key (browser-safe).
  TURN: { provider: 'metered', app: '', apiKey: '' },
  TURN_MS: 3000,            // credentials fetch timeout; slower or failed = STUN only
  // Network check before online play (net/checkNetwork.js): the PeerJS signaling WebSocket, and a
  // second public STUN server on another host, so two answers can show a symmetric NAT.
  SIGNAL_WS: 'wss://0.peerjs.com/peerjs',
  CHECK_STUN: [{ urls: 'stun:stun.cloudflare.com:3478' }],
  CHECK_MS: 3500,
};

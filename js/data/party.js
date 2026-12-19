// Quiz Party rules (js/pages/party, see "Quiz Party" in CLAUDE.md). Pure data, no imports.
export const PARTY = {
  COUNTDOWN_MS: 3000,       // "3, 2, 1" before every online question
  QUESTION_MS: 20000,       // an online question closes after this long
  CONNECT_MS: 15000,        // no player connected by then: show "Try the same Wi-Fi" and pass the phone
  MAX_PLAYERS: 8,
  MIN_PLAYERS: 2,
  ROUNDS: [5, 10, 15],      // questions per game in rounds format (pass the phone: rounded up to full laps)
  DEFAULT_ROUNDS: 10,
  BOARD_COLS: 5,            // board categories at most (the test's domains, or a domain's objectives)
  VALUES: { easy: 100, medium: 200, 'medium-hard': 300, hard: 400 },
  TIERS: ['easy', 'medium', 'medium-hard', 'hard'],
  STAND_BONUS: 500,         // last player standing earns this before the final ranking
  STAND_MAX: 15,            // finale questions (or laps) at most; every survivor then earns the bonus
  STAND_STEP: 4,            // finale difficulty: Sudden Death streak = finale question number x this
  NAME_MAX: 16,
  CODE_LEN: 4,
  CODE_CHARS: 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
  PEER_PREFIX: 'quizbuffet-party-',
  // Free public STUN only. No TURN relay (PeerJS's default config would add its own TURN servers).
  ICE: [{ urls: 'stun:stun.l.google.com:19302' }],
};

// Morse code and ciphers (/skills/morse/, see "Morse code and ciphers" in CLAUDE.md). Pure data.
// CODE is International Morse code as Recommendation ITU-R M.1677-1 (10/2009), Annex 1, Part I,
// sections 1.1.1 to 1.1.3 lists it: letters, figures and the punctuation marks with a written sign
// (our own table of the facts, checked one by one against the recommendation on 2026-12-30). Left
// out of the drills: accented e (..-..), the multiplication sign (sent as X) and the service
// signals with no written sign (understood, error, wait, end of work and so on). This is NOT
// American (railroad) Morse, which spells C, O, R, Y, Z and others differently.
export const MORSE = {
  PATH: '/skills/morse/',
  SOURCE: 'https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en',
  // ITU-R M.1677-1 section 2: dash = 3 dots, 1 dot between the signals of a letter, 3 between
  // letters, 7 between words. A dot of 80 ms is 15 words a minute (1200 / 80, the PARIS word).
  UNIT_MS: 80,
  DASH: 3, GAP_SIGNAL: 1, GAP_LETTER: 3, GAP_WORD: 7,
  FREQ: 600,
  // Tap it: a press shorter than this is a dot, as long or longer a dash.
  TAP_DASH_MS: 220,
  ROUND: 10,
  PASS: 8,
  // Learn groups: letters four at a time (the last group takes the rest), then figures and
  // punctuation five and six at a time, each sorted shortest to send first (learnGroups.js).
  GROUP: { letters: 4, figures: 5, punct: 6 },
  CODE: {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..',
    J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
    S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
    1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....',
    6: '-....', 7: '--...', 8: '---..', 9: '----.', 0: '-----',
  },
  // Punctuation: [sign, code, name key mc.p.<name>]
  PUNCT: [
    ['.', '.-.-.-', 'period'], [',', '--..--', 'comma'], [':', '---...', 'colon'],
    ['?', '..--..', 'question'], ["'", '.----.', 'apostrophe'], ['-', '-....-', 'hyphen'],
    ['/', '-..-.', 'slash'], ['(', '-.--.', 'open'], [')', '-.--.-', 'close'],
    ['"', '.-..-.', 'quotes'], ['=', '-...-', 'double'], ['+', '.-.-.', 'plus'], ['@', '.--.-.', 'at'],
  ],
  CIPHERS: ['caesar', 'atbash', 'rail', 'vigenere'],
  VIG_KEYS: ['SUN', 'KEY', 'OWL', 'MAP', 'SKY', 'RED', 'BOX', 'TEA'],
  // Our own list of common, everyday English words for the ciphers (checked in the build: a to z,
  // 4 to 7 letters, no repeats).
  WORDS: ('apple bread chair cloud dance eagle field garden happy house island jelly kite lemon music night '
    + 'ocean paper queen river smile table tiger water yellow zebra bottle candle forest friend guitar '
    + 'honey jacket kitten ladder marble needle orange pencil rabbit salad sunny tunnel violin window '
    + 'basket button cookie dragon engine flower ginger hammer iron jungle lizard mirror nature planet '
    + 'puzzle rocket silver turtle unicorn velvet wagon winter beach clock dream frost grape heart '
    + 'light money north peach quiet radio seven storm sugar thumb train wheel world brave camel daisy '
    + 'fancy giant horse juice koala lucky maple noble olive piano robin snake tulip uncle viola whale '
    + 'acorn bench cabin dolphin feather goose harbor igloo kettle lantern meadow nickel parrot pillow '
    + 'saddle spoon stone toast travel valley walnut').split(' '),
};

// Famous American words (/skills/famous-words/, see "Famous American words" in CLAUDE.md): famous
// lines copied exactly from official transcripts of founding documents, laws, court rulings and
// speeches (data/famous-words/, checked on every build by scripts/lib/checkFamousWords.mjs).
// Three ways to play: who said it, finish the line, which came first. A round is 10 questions;
// Start plays a mixed round (MIX: how many of each).
export const FW = {
  PATH: '/skills/famous-words/',
  BANK: '/data/famous-words/bank.json',
  ROUND: 10,
  MODES: ['who', 'finish', 'when'],
  MIX: { finish: 4, who: 3, when: 3 },
  // the site that holds each transcript, for the "Read it at ..." link and the credit
  HOSTS: { 'www.archives.gov': 'nara', 'www.reaganlibrary.gov': 'nara', 'www.loc.gov': 'loc', 'www.senate.gov': 'senate', 'www.nps.gov': 'nps', 'amhistory.si.edu': 'si' },
};

// The periodic table game (/skills/periodic-table/, see "Periodic table" in CLAUDE.md). Element
// data is js/data/elements.js; these are the game's rules.
export const PT = {
  PATH: '/skills/periodic-table/',
  PUBCHEM: 'https://pubchem.ncbi.nlm.nih.gov/periodic-table/',
  CIAAW: 'https://www.ciaaw.org/abridged-atomic-weights.htm',
  // Learning steps: the first 20 elements, the first 36, then all 118.
  STEPS: [20, 36, 118],
  ROUND: 10,
  // Right answers in a round on the player's own step that move them up a step.
  PASS: 9,
  // Start plays these in turn; each also has its own button.
  MODES: ['sym', 'name', 'find', 'num'],
  // Nobody has made a visible amount of these, so their state at room temperature is predicted.
  PREDICTED_FROM: 104,
};

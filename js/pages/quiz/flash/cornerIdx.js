// The two playing-card corner indexes of a face: one to four diamonds for the difficulty (the
// bottom one turned 180 degrees), decorative and hidden from screen readers.
const LEVELS = ['easy', 'medium', 'medium-hard', 'hard'];

export function cornerIdx(difficulty) {
  const pips = '<i></i>'.repeat(Math.max(1, LEVELS.indexOf(difficulty) + 1));
  return `<span class="flc-idx flc-idx-a" aria-hidden="true">${pips}</span><span class="flc-idx flc-idx-b" aria-hidden="true">${pips}</span>`;
}

// Installed English voices, best first: en-US, then Enhanced/Premium, then natural-sounding
// engines. Novelty voices are dropped. Same approach as the lawyers project's announcer.
const NOVELTY = /fred|zarvox|albert|bahh|bells|boing|bubbles|cellos|wobble|trinoids|whisper|organ|good news|bad news|jester|superstar|junior|ralph|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed/i;

export function rankVoices() {
  const score = v => (/en[-_]US/i.test(v.lang) ? 8 : 0)
    + (/enhanced|premium/i.test(v.name) ? 4 : 0)
    + (/siri|natural|neural|online/i.test(v.name) ? 2 : 0)
    + (/^Google US English$|Samantha|Alex|Ava|Allison|Tom|Evan|Nathan|Aaron/i.test(v.name) ? 1 : 0);
  return speechSynthesis.getVoices()
    .filter(v => /^en([-_]|$)/i.test(v.lang) && !NOVELTY.test(v.name))
    .sort((a, b) => score(b) - score(a));
}

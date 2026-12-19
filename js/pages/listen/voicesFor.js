// The voices offered for a language, best first. Phones and Macs ship dozens of joke and
// robot voices (Zarvox, Bubbles, Grandpa, Bad News...), so only good ones are listed:
// Enhanced/Premium/Natural/Siri, Google, Microsoft Online, and the well-known named voices.
// If none of those exist for the language, every non-joke voice is offered instead.
const NOVELTY = /\b(fred|zarvox|albert|bahh|bells|boing|bubbles|cellos|wobble|trinoids|whisper|organ|pipe organ|good news|bad news|jester|superstar|ralph|junior|kathy|grandma|grandpa|rocko|shelley|sandy|eddy|flo|reed|agnes|bruce|vicki|victoria|princess|deranged|hysterical)\b/i;
// The default voice per language when the device has it (owner choice: Daniel for English).
const FIRST = { en: /\bdaniel\b/i };
const QUALITY = /enhanced|premium|natural|neural|siri|online/i;
const NAMED = /\b(samantha|alex|daniel|karen|moira|tessa|ava|allison|aaron|evan|tom|serena|arthur|martha|fiona|zoe|susan|nathan|nicky|joelle|noelle|kate|oliver|jamie|catherine|rishi|amelie|am\u00e9lie|thomas|audrey|aurelie|monica|m\u00f3nica|paulina|jorge|diego|francisca|marisol)\b/i;
export function voicesFor(voices, lang, country = '') {
  const norm = v => String(v.lang || '').replace('_', '-').toLowerCase();
  const want = `${lang}-${country}`.toLowerCase();
  const good = v => QUALITY.test(v.name) || /google/i.test(v.name) || NAMED.test(v.name);
  const score = v => (FIRST[lang]?.test(v.name) ? 50 : 0) + (QUALITY.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 6 : 0)
    + (NAMED.test(v.name) ? 4 : 0) + (norm(v) === want ? 2 : 0) + (v.localService === true ? 1 : 0);
  const ok = voices.filter(v => (norm(v) === lang || norm(v).startsWith(`${lang}-`)) && !NOVELTY.test(v.name));
  const best = ok.filter(good);
  return (best.length ? best : ok).sort((a, b) => score(b) - score(a));
}

// Gives each speaker in a script a voice: the best voice matching the requested gender when the
// name says so, and a second distinct voice for a second speaker. With only one voice installed,
// the second speaker gets the same voice at a different pitch.
import { rankVoices } from './rankVoices.js';

const FEMALE = /female|samantha|ava|allison|susan|zoe|victoria|karen|moira|tessa|fiona|serena|joanna|salli|kendra|kimberly|jenny|aria|emma|michelle|nicky|google us english/i;
const MALE = /\bmale\b|alex|tom|aaron|evan|nathan|daniel|arthur|oliver|rishi|guy|davis|tony|christopher|eric|roger|steffan|google uk english male/i;

export function castVoices(lines, genders = {}) {
  const ranked = rankVoices();
  const speakers = [...new Set([...Object.keys(genders), ...lines.map(l => l.speaker)])];
  const used = [];
  const cast = {};
  for (const spk of speakers) {
    const g = genders[spk];
    const want = g === 'male' ? MALE : g === 'female' ? FEMALE : null;
    const fresh = ranked.filter(v => !used.includes(v));
    const voice = (want && fresh.find(v => want.test(v.name) && !(g === 'female' && /\bmale\b/i.test(v.name))))
      || fresh[0] || ranked[0] || null;
    const reused = voice && used.includes(voice);
    cast[spk] = { voice, pitch: reused ? (g === 'male' ? 0.75 : 1.25) : 1 };
    used.push(voice);
  }
  return cast;
}

// The voice Listen reads with: the one stored for this language if it is still installed,
// otherwise the best sounding match from voicesFor() (not the phone default, often robotic). null when the phone has none for the language.
import { voicesFor } from './voicesFor.js';

export function pickVoice(voices, lang, country, savedUri) {
  const list = voicesFor(voices, lang, country);
  return list.find(v => v.voiceURI === savedUri) || list[0] || null;
}

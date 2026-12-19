// Question text made ready for speech: no URLs, no code or bold marks (backticks, asterisks,
// underscores used as marks), no empty brackets left behind, single spaces.
export function cleanSpeech(s) {
  return String(s ?? '')
    .replace(/\bhttps?:\/\/\S+|\bwww\.\S+/gi, '')
    .replace(/`+/g, '')
    .replace(/\*\*|__/g, '')
    .replace(/\(\s*[,.;:]?\s*\)|\[\s*\]/g, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

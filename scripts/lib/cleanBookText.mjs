// Turns a public-domain book's plain text into paragraphs a US keyboard can type: illustration
// notes and italic underscores removed, curly quotes straightened, dashes written as a spaced
// hyphen, accents dropped, each paragraph on one line with single spaces. A French book
// (lang 'fr') keeps the lower-case accented letters a French keyboard types (BOOK_ACCENTS);
// its guillemets become straight quotes, accented capitals lose the accent and the space French
// print puts before ! ? ; : is dropped (the source texts disagree on it).
const MAP = { '‘': "'", '’': "'", '‚': "'", '“': '"', '”': '"', '„': '"', '…': '...', 'æ': 'ae', 'Æ': 'AE', 'œ': 'oe', 'Œ': 'OE', '½': ' 1/2', '¼': ' 1/4', '¾': ' 3/4', '×': 'x', '°': ' degrees', '·': '.', '•': '*', '\u00a0': ' ', '\u2009': ' ', '\u200a': '', '\ufeff': '', '′': "'", '″': '"' };

export const BOOK_ACCENTS = 'àâäçéèêëîïôöùûü';
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function cleanBookText(text, lang = 'en') {
  const fr = lang === 'fr';
  const s = (fr ? text.replace(/\[(?:Note|Illustration|\*|\d)[^\]]*\]/g, '').replace(/[\u00ab\u201c]\s*/g, '"').replace(/\s*[\u00bb\u201d]/g, '"').replace(/[\u202f\u00a0]/g, ' ').replace(/\u00ba|\u00b0/g, 'o').replace(/&euro;&rdquo;/g, '-- ').replace(/\*{3}\d+\*{3}/g, '').replace(/\*(?=\S)([^*\n]+)\*/g, '$1') : text)
    .replace(/\[Illustration[^\]]*\]/g, '')
    .replace(/£\s?(\d[\d,.]*)/g, '$1 pounds')
    .replace(/£/g, 'pounds ')
    .replace(/[‘’‚“”„…æÆœŒ½¼¾×°·•\u00a0\u2009\u200a\ufeff′″]/g, c => MAP[c])
    .replace(/\s*(?:[\u2012-\u2015]+|-{2,})\s*/g, ' - ')
    .normalize('NFC').replace(/[^\x00-\x7f]/g, c => (fr && BOOK_ACCENTS.includes(c) ? c : plain(c)))
    .replace(/_/g, '');
  return s.split(/\n\s*\n/)
    .map(p => p.replace(/\s+/g, ' ').trim())
    .map(p => (fr ? p.replace(/ ([!?;:])/g, '$1') : p))
    .filter(p => /[A-Za-z0-9]/.test(plain(p)));
}

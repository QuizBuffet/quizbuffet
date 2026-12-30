// One flag drawing. alt is given by the caller: never the country's name while the question is
// open in "Name the flag", or it would give the answer away.
import { FQ } from '../../data/flags.js';
import { esc } from '../mentalMath/esc.js';

export function flagImgHtml(code, alt, cls = 'fq-img') {
  return `<img class="${cls}" src="${FQ.DIR}${code}.svg" alt="${esc(alt)}" width="300" height="200" decoding="async">`;
}

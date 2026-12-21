// Word Scramble tile art: letterpress type blocks (cream, saffron, cream, denim, as in the game)
// over the denim rack with its empty cells. Decorative.
import { t } from '../../../i18n/t.js';

export function wsArtScramble() {
  const blocks = [...t('cert.waysScrWord')].map((c, i) => `<i class="ws-blk ws-blk-${i % 4}">${c}</i>`).join('');
  return `<span class="ws-art ws-art-scr" aria-hidden="true"><span class="ws-blks">${blocks}</span><span class="ws-rack">${'<i></i>'.repeat(7)}</span></span>`;
}

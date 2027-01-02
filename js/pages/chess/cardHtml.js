// One lesson as a card: its starting position, number, goal, name, side and best play, the tip,
// Learn it (step by step), Play it alone (Play again once solved, with the fewest moves it took) and the book's moves, which open
// inside the card.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { parseFen } from './parseFen.js';
import { boardHtml } from './boardHtml.js';
import { lineSan } from './lineSan.js';

export function cardHtml(l, i, got, off) {
  const title = t(`ch.l${l.id}.title`);
  const solved = got ? `<span class="ch-done"><span aria-hidden="true">&#10003;</span> ${esc(t('ch.solvedIn', { count: got, n: fmtNum(got) }))}</span>` : '';
  return `
            <li class="ch-card">${boardHtml(parseFen(l.fen).b, { flip: l.kind === 'hold' })}
              <div class="ch-info">
                <p class="ch-chips"><span class="ch-num">${i + 1}</span><span class="ch-chip">${esc(t(`ch.goalShort.${l.kind}`))}</span>${solved}</p>
                <h3>${esc(title)}</h3>
                <p class="ch-line1">${esc(t(`ch.line.${l.kind}`, { n: fmtNum(l.best || CHESS.HOLD) }))}</p>
                <p class="ch-tiptext">${esc(t(`ch.l${l.id}.tip`))}</p>
                <div class="ch-acts"><button type="button" class="ch-key" data-act="learn" data-li="${i}" aria-label="${esc(`${t('ch.gd.learn')}: ${title}`)}"${off}>${esc(t('ch.gd.learn'))}</button><button type="button" class="ch-pill" data-act="lesson" data-li="${i}" aria-label="${esc(`${t(got ? 'ch.again' : 'ch.gd.alone')}: ${title}`)}"${off}>${esc(t(got ? 'ch.again' : 'ch.gd.alone'))}</button><button type="button" class="ch-pill" data-act="book" aria-expanded="false" aria-controls="ch-book-${l.id}"${off}>${esc(t('ch.showBook'))}</button></div>
                <div class="ch-book" id="ch-book-${l.id}" hidden><p class="ch-moves" translate="no">${esc(lineSan(l.fen, l.line).text)}</p><p>${esc(t('ch.bookNote'))}</p></div>
              </div></li>`;
}

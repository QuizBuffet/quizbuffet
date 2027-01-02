// The lessons page (also drawn by the build with an empty store, buttons disabled, so the first
// browser draw moves nothing): one big Start that names the next lesson not solved yet, a small
// square per lesson for progress, the next lesson's board, the six pieces explained, then every
// lesson as a card, in five folds.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { nextLesson } from './nextLesson.js';
import { parseFen } from './parseFen.js';
import { boardHtml } from './boardHtml.js';
import { cardHtml } from './cardHtml.js';
import { squaresHtml } from './squaresHtml.js';
import { piecesHtml } from './piecesHtml.js';
import { lessonMoves } from './lessonMoves.js';

export function homeHtml(store, ready) {
  const off = ready ? '' : ' disabled';
  const ni = nextLesson(store), nl = CHESS.LESSONS[ni], total = CHESS.LESSONS.length;
  const done = CHESS.LESSONS.filter(l => store.solved[l.id]).length;
  // one fold per part of the chapter, the part with the next lesson open
  const groups = [1, 2, 3, 4, 5].map(g => {
    const mine = CHESS.LESSONS.filter(l => l.part === g), got = mine.filter(l => store.solved[l.id]).length;
    return `
        <details class="ch-group${g > 1 ? ' ch-tall' : ''}"${nl.part === g ? ' open' : ''}>
          <summary><span class="ch-kick">${esc(t(`ch.g${g}.kick`))} · ${esc(t('ch.groupDone', { n: fmtNum(got), total: fmtNum(mine.length) }))}</span>
          <h2>${esc(t(`ch.g${g}.title`))}</h2>
          <span class="ch-sub">${esc(t(`ch.g${g}.sub`))}</span></summary>
          <ol class="ch-cards">${mine.map(l => cardHtml(l, CHESS.LESSONS.indexOf(l), store.solved[l.id], off)).join('')}</ol>
        </details>`;
  }).join('');
  return `
      <div class="ch-go">
        <button type="button" class="ch-start" data-act="start"${off}><b>${esc(t('ch.start'))}</b><span>${esc(t('ch.startSub', { n: ni + 1, title: t(`ch.l${nl.id}.title`) }))}</span></button>
        ${squaresHtml(store, done === total ? -1 : ni)}
        <p class="ch-progress"><b>${esc(done === total ? t('ch.allDone') : t('ch.progress', { n: done, total }))}</b> · ${esc(t('ch.kept'))}</p>
      </div>
      <div class="ch-hero-board">${boardHtml(parseFen(nl.fen).b, { flip: nl.kind === 'hold' })}<p class="ch-cap">${esc(t(`ch.cap.${nl.kind}`, { l: ni + 1, n: fmtNum(lessonMoves(nl)) }))}</p></div>${piecesHtml()}
      <div class="ch-groups">${groups}
      </div>`;
}

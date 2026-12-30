// The lesson list (also drawn by the build with an empty store, buttons disabled, so the first
// browser draw moves nothing): one big Start that opens the next lesson not solved yet, then every
// lesson with its goal and, once solved, the fewest moves it took.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { nextLesson } from './nextLesson.js';

export function homeHtml(store, ready) {
  const off = ready ? '' : ' disabled';
  const ni = nextLesson(store), nl = CHESS.LESSONS[ni];
  const done = CHESS.LESSONS.filter(l => store.solved[l.id]).length;
  const items = CHESS.LESSONS.map((l, i) => {
    const got = store.solved[l.id];
    const tag = got ? `<span class="ch-done">${esc(t('ch.solvedIn', { count: got, n: fmtNum(got) }))}</span>` : '';
    return `<li class="${got ? 'ch-got' : ''}"><span class="ch-ln">${esc(t('ch.lessonN', { n: i + 1 }))}</span><b>${esc(t(`ch.l${l.id}.title`))}</b><span class="ch-lg">${esc(t(`ch.goalShort.${l.kind}`))}</span>${tag}<button type="button" class="mm-btn" data-act="lesson" data-li="${i}"${off}>${esc(t(got ? 'ch.again' : 'ch.play'))}</button></li>`;
  }).join('');
  return `
      <div class="mm-big ch-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${off}><span class="mm-bigt">${esc(t('ch.start'))}</span><span class="mm-bigs">${esc(t('ch.startSub', { n: ni + 1, title: t(`ch.l${nl.id}.title`) }))}</span></button></div>
      <p class="ch-progress">${esc(done === CHESS.LESSONS.length ? t('ch.allDone') : t('ch.progress', { n: done, total: CHESS.LESSONS.length }))}</p>
      <h2 class="ch-lh">${esc(t('ch.lessonsTitle'))}</h2>
      <ol class="ch-lessons">${items}</ol>
      <p class="mm-note">${esc(t('ch.saved'))}</p>`;
}

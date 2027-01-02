// The words of a guided lesson, under (or beside) the board: what the lesson is about, then for
// each step what to do and why, then the idea once more and the way into playing it alone.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { guideStep } from './guideStep.js';
import { sqName } from './sqName.js';

export function coachHtml(g) {
  const id = g.lesson.id, at = g.guide.at;
  const btn = (act, key, cls, extra = '') => `<button type="button" class="${cls}" data-act="${act}"${extra}>${esc(t(key))}</button>`;
  const box = (head, lines, acts) => `<div class="ch-coach" role="status" aria-live="polite"><p class="ch-step">${esc(head)}</p>${lines}</div><div class="ch-cacts">${acts}</div>`;
  if (at === 'intro') return box(t('ch.gd.about'), `<p class="ch-cwhy">${esc(t(`ch.gd.l${id}.intro`))}</p>`, btn('gstart', 'ch.gd.show', 'ch-key', ' id="ch-next"') + btn('retry', 'ch.gd.alone', 'ch-link'));
  if (at === 'done') return box(t('ch.gd.done'), `<p class="ch-cwhy">${esc(t(`ch.l${id}.tip`))}</p>`, btn('retry', 'ch.gd.try', 'ch-key', ' id="ch-next"') + btn('learn', 'ch.gd.again', 'ch-link'));
  const { n, move } = guideStep(g);
  // nothing asked yet (White moves first, or a reload during the computer's pause)
  if (!g.guide.piece) return box(t('ch.gd.about'), `<p class="ch-cwhy">${esc(t('ch.thinking'))}</p>`, '');
  const to = sqName(g.guide.moveTo);
  const act = g.guide.nudge && move ? t('ch.gd.nudge') : t(`ch.gd.do.${g.guide.castle ? 'castle' : g.guide.piece}`, { sq: to });
  return box(t('ch.gd.step', { n: fmtNum(n + 1), total: fmtNum(g.guide.notes.length) }),
    `<p class="ch-do">${esc(act)}</p><p class="ch-cwhy">${esc(t(`ch.gd.l${id}.${g.guide.notes[n]}`))}</p>`, btn('retry', 'ch.gd.alone', 'ch-link'));
}

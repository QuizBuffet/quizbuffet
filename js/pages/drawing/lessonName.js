// A cursive lesson's name: the two stroke lessons by name, the letter groups as "Group 2: n m x v".
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';

export function lessonName(li) {
  const ls = DR.LESSONS[li];
  if (ls.id === 'strokes' || ls.id === 'capitals') return t(`dr.lesson.${ls.id}`);
  return t('dr.lessonGroup', { n: li - 1, letters: ls.items.join(' ') });
}

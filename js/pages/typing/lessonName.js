// A lesson's name: "Keys F J" for a keys lesson, else its typ.lesson.<name> string.
import { t } from '../../i18n/t.js';

export function lessonName(lesson) {
  return lesson.keys ? t('typ.lesson.keys', { keys: lesson.keys.toUpperCase().split('').join(' ') }) : t(`typ.lesson.${lesson.name}`);
}

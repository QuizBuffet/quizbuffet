// The name of one part of a question for "Now reading · <part>": Question, Choice B, Pause,
// Answer or Why.
import { t } from '../../i18n/t.js';

export function listenPartName(seg) {
  if (!seg) return '';
  if (seg.kind === 'opt') return t('listen.partChoice', { letter: seg.id.toUpperCase() });
  if (seg.kind === 'gap') return t('listen.partPause');
  if (seg.kind === 'ans') return t('listen.answerLabel');
  if (seg.kind === 'why') return t('listen.whyLabel');
  return t('listen.partQuestion');
}

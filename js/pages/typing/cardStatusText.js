// The one-line state of a book on its shelf card and book screen.
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { dayDate } from './dayDate.js';

export function cardStatusText(status, today) {
  if (status.state === 'new') return t('typ.cardNew');
  if (status.state === 'done') return t('typ.cardDone', { date: fmtDate(dayDate(status.finished), 'short') });
  if (status.state === 'late') return t('typ.cardLate');
  const left = status.due - today;
  return left > 0 ? t('typ.cardDue', { count: left }) : t('typ.cardDueToday');
}

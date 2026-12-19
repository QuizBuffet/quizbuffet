// "Ana, Ben and Chris" from player ids, in the page's language (Intl.ListFormat), escaped.
import { partyEsc } from './partyEsc.js';
import { getLocale } from '../../../i18n/getLocale.js';

export function partyNames(view, ids) {
  const names = (ids || []).map(id => view.players.find(p => p.id === id)?.name).filter(Boolean).map(partyEsc);
  try { return new Intl.ListFormat(getLocale(), { type: 'conjunction' }).format(names); } catch (_) { return names.join(', '); }
}

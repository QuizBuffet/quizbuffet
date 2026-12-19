// Remembers a class link on this device (see getClassLinks.js), newest first, CLASS.SAVED_MAX at most.
import { CLASS } from '../../data/classQuiz.js';
import { getClassLinks } from './getClassLinks.js';

export function saveClassLink(link) {
  const list = [link, ...getClassLinks().filter(l => l.id !== link.id)].slice(0, CLASS.SAVED_MAX);
  try { localStorage.setItem('qb_class_links', JSON.stringify(list)); } catch (_) {}
}

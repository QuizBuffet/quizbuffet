// The choice order on screen for the current practice question, kept in sessionStorage
// (qbs_<key>_shown) so a reload before answering shows the same order. A different question
// gets a fresh order from choiceOrder(); handleAnswer clears it once the answer is in (the
// order then rides on the pending explanation, see saveWrongAnswer).
import { choiceOrder } from '../components/question/choiceOrder.js';

export function shownOrder(sessionKey, question) {
  const key = `qbs_${sessionKey}_shown`;
  const qid = `${question._storageKey || ''}#${question.id}`;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (saved && saved.q === qid && Array.isArray(saved.order)) return saved.order;
  } catch (_) {}
  const order = choiceOrder(question);
  try { sessionStorage.setItem(key, JSON.stringify({ q: qid, order })); } catch (_) {}
  return order;
}

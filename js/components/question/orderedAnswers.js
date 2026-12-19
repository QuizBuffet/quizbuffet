// The question's answers in display order, each with its on-screen letter (A, B, C, D by
// position). An order that is not a permutation of the answer ids (missing, stale, or from an
// older build) falls back to the written order.
export function orderedAnswers(question, order) {
  const byId = Object.fromEntries(question.answers.map(a => [a.id, a]));
  const ok = Array.isArray(order) && order.length === question.answers.length
    && new Set(order).size === order.length && order.every(id => byId[id]);
  const list = ok ? order.map(id => byId[id]) : question.answers;
  return list.map((a, i) => ({ ...a, letter: String.fromCharCode(65 + i) }));
}

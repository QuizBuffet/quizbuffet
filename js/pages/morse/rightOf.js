// Whether an answer to a question is right (null is a question not answered).
export function rightOf(q, got) {
  return got !== null && got !== undefined && got === q.ans;
}

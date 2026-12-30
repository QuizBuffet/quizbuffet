// Whether an answer is right: a number for arithmetic and series, 's'/'o' for opposites, true or
// false for sentences, a choice index for analogies. null (skipped or out of time) is never right.
export function rightOf(item, got) {
  return got !== null && got !== undefined && got === item.ans;
}

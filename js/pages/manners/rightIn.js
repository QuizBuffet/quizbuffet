// How many answers in got match their situations.
export function rightIn(items, got) {
  return got.filter((g, k) => g != null && g === items[k].a).length;
}

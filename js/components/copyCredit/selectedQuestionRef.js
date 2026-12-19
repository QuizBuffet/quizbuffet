// The data-qb-q value of the first quiz element the selection touches, or '' when the
// selection holds no quiz content (then the copy is left to the browser).
export function selectedQuestionRef(selection) {
  const marked = document.querySelectorAll('[data-qb-q]');
  for (let i = 0; i < selection.rangeCount; i++) {
    const range = selection.getRangeAt(i);
    for (const el of marked) if (range.intersectsNode(el)) return el.dataset.qbQ;
  }
  return '';
}

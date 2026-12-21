// Section header on the cert page: the number (a CSS counter, so a section a test lacks leaves
// no gap; visual only), the real <h2> with its id for anchors, and an optional note on the right
// (noteHtml may hold a live element, e.g. the match games' "5 left" hint).
export function cpHeadHtml(title, id = '', noteHtml = '') {
  return `<div class="cp-head">
      <h2 class="cp-title"${id ? ` id="${id}"` : ''}><span class="cp-num" aria-hidden="true"></span>${title}</h2>
      ${noteHtml ? `<div class="cp-note">${noteHtml}</div>` : ''}
    </div>`;
}

// The run as squares, one per question: right (solid green), missed (hatched red, so it reads
// without colour too), the question on screen (solid ink), still to come (empty). Decorative:
// the label beside it and the ledger say the same in words.
export function dbfSquaresHtml(res, total, cur = -1) {
  let out = '';
  for (let i = 0; i < total; i++) {
    const cls = i < res.length ? (res[i] ? ' is-r' : ' is-m') : i === cur ? ' is-cur' : '';
    out += `<span class="dbf-sq${cls}"></span>`;
  }
  return `<span class="dbf-sqs" aria-hidden="true">${out}</span>`;
}

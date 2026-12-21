// A single centred ticket for the screens that only say one thing: the network check, opening
// the room, a failure, the join form. inner: the ticket's own HTML; after: anything under it.
export function partyCardHtml(inner, after = '', cls = '') {
  return `<div class="pt-scr pt-center"><section class="pt-ticket pt-notice${cls ? ` ${cls}` : ''}">${inner}</section>${after}</div>`;
}

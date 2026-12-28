import { CHEVRON_SVG } from './chevronSvg.js';
import { escAttr } from './escAttr.js';

// One home category: heading plus its cards. With `toggle`, the heading is a real button that
// shows or hides the cards (aria-expanded, aria-controls); while a search is typed it is plain text.
// --n (card count) sizes the block's placeholder while the browser skips it off screen
// (content-visibility in the "Home wide screen" CSS block).
export function catHeadingHtml(id, domId, cat, count, cardsHtml, { toggle, collapsed }) {
  const countHtml = `<span class="cert-list-count">${count}</span>`;
  const head = toggle
    ? `<button type="button" class="hcat-toggle" data-hcat="${escAttr(id)}" aria-expanded="${!collapsed}" aria-controls="${domId}">${cat}${CHEVRON_SVG}${countHtml}</button>`
    : `${cat} ${countHtml}`;
  return `
    <div class="cert-category${toggle && collapsed ? ' hcat-closed' : ''}" style="--n:${count}">
      <h4 class="cert-category-heading">${head}</h4>
      <div class="cert-category-cards" id="${domId}"${toggle && collapsed ? ' hidden' : ''}>${cardsHtml}</div>
    </div>`;
}

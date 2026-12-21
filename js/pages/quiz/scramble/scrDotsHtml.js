// Progress dots for a round: saffron solved, tomato skipped, charcoal the current term, tan the
// ones to come. Decorative (aria-hidden); the text beside it says "Term n of N". Returns HTML.
export function scrDotsHtml(s, cls = '') {
  return `<span class="scr-dots${cls ? ` ${cls}` : ''}" aria-hidden="true">${s.keys.map((_, i) => {
    const r = s.res[i];
    const k = r ? (r.p != null ? 'ok' : 'skip') : i === s.i && s.status === 'play' ? 'now' : 'todo';
    return `<span class="scr-dot scr-dot-${k}"></span>`;
  }).join('')}</span>`;
}
